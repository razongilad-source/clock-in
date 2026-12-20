import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, dedup, prune, unpartition, textureCompress, resample, reorder, quantize } from '@gltf-transform/functions';
import { EXTMeshoptCompression } from '@gltf-transform/extensions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const U = '/tmp/ubcs/universal-base-characters/';
const KEEP_CLIPS = ['Idle_Loop', 'Idle_Talking_Loop', 'Walk_Loop', 'Walk_Formal_Loop', 'Jog_Fwd_Loop', 'Sitting_Enter', 'Sitting_Idle_Loop', 'Sitting_Exit', 'Sitting_Talking_Loop', 'Driving_Loop', 'Interact', 'PickUp_Table', 'Fixing_Kneeling', 'Dance_Loop', 'Jump_Land', 'Push_Loop', 'Crouch_Idle_Loop'];
const parts = [
  ['', U + 'Regular_Male_FullBody.gltf', 'body_m'],
  ['F__', U + 'Regular_Female_FullBody.gltf', 'body_f'],
  ...['SimpleParted', 'SlickBack', 'Buzzed', 'Dreads', 'Mohawk', 'Ponytail', 'Balding', 'Beard', 'Moustache', 'MuttonChops'].map((n, i) => [`H${i}__`, U + `Hair_${n}.gltf`, 'hair_' + n]),
  ['A__', '/tmp/ual/UAL1_Standard.glb', 'anims'],
];
const target = new Document(); target.createBuffer(); const scene = target.createScene('people'); target.getRoot().setDefaultScene(scene);
for (const [prefix, path, name] of parts) {
  const src = await io.read(path);
  const root = src.getRoot();
  if (name === 'anims') {
    root.listAnimations().forEach((a) => { if (!KEEP_CLIPS.includes(a.getName())) a.dispose(); });
    root.listMeshes().forEach((m) => m.dispose());
    root.listSkins().forEach((s) => s.dispose());
    root.listMaterials().forEach((m) => m.dispose());
  }
  if (prefix) root.listNodes().forEach((n) => n.setName(prefix + n.getName()));
  const roots = root.getDefaultScene().listChildren();
  const map = mergeDocuments(target, src);
  const holder = target.createNode(name); for (const r of roots) holder.addChild(map.get(r)); scene.addChild(holder);
  for (const s of target.getRoot().listScenes()) if (s !== scene) s.dispose();
}
// drop unused vertex streams the runtime never reads
for (const m of target.getRoot().listMeshes()) for (const p of m.listPrimitives()) for (const a of ['TEXCOORD_1', 'TEXCOORD_2', 'TEXCOORD_3', 'COLOR_0', 'COLOR_1']) p.setAttribute(a, null);
// roughness maps are replaced by constants at runtime
for (const mat of target.getRoot().listMaterials()) mat.setMetallicRoughnessTexture(null);
await target.transform(
  unpartition(), dedup(), prune(), resample(),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [1024, 1024], quality: 82, slots: /baseColor/ }),
  textureCompress({ encoder: sharp, targetFormat: 'webp', resize: [512, 512], quality: 85, slots: /normal/ }),
  reorder({ encoder: MeshoptEncoder }),
  quantize({ pattern: /^(TEXCOORD|JOINTS|WEIGHTS)/ }),
);
target.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
await io.write(process.argv[2], target);
console.log('anims', target.getRoot().listAnimations().map((a) => a.getName()).join(','));
console.log('textures', target.getRoot().listTextures().map((t) => t.getName() + ':' + t.getMimeType() + ':' + t.getImage().byteLength).join(' '));
