import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { mergeDocuments, dedup, prune, meshopt, unpartition } from '@gltf-transform/functions';
import { MeshoptDecoder, MeshoptEncoder } from 'meshoptimizer';
import sharp from 'sharp';
await MeshoptDecoder.ready; await MeshoptEncoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder, 'meshopt.encoder': MeshoptEncoder });
const NF = '/tmp/pk/nf/package/library/lowpoly/', KF = '/tmp/kk/KayKit-Furniture-Bits-1.0/addons/kaykit_furniture_bits/Assets/gltf/', KR = '/tmp/kk/KayKit-Restaurant-Bits-1.0/addons/kaykit_restaurant_bits/Assets/gltf/', KC = '/tmp/kk/KayKit-City-Builder-Bits-1.0/addons/kaykit_city_builder_bits/Assets/gltf/';
// roles: 0 keep 1 skin 2 skinShade 3 hair 4 hairShade 5 hairLight 6 top 7 pants 8 shoes 9 hat 10 glassesFrame 11 glassesLens 12 hide 20 paint
const HEAD = { m_a: { '13,3': 1, '1,3': 3, '7,3': 10, '9,3': 11 }, m_b: { '15,3': 1, '11,3': 3, '13,3': 4, '7,3': 3 }, m_c: { '15,3': 1, '11,3': 3, '11,2': 9 }, m_d: { '15,3': 1, '11,3': 3 }, m_e: { '15,3': 1, '13,3': 3, '7,3': 10, '9,3': 11 }, m_f: { '11,3': 1, '1,3': 3 },
  f_a: { '13,3': 1, '1,3': 3 }, f_b: { '15,3': 1, '11,3': 3 }, f_c: { '11,3': 1, '3,3': 3 }, f_d: { '15,3': 1, '11,3': 3 }, f_e: { '15,3': 1, '1,3': 3 }, f_f: { '15,3': 1, '13,3': 3, '11,3': 5 } };
const BODY = { m_a: { '3,2': 6, '11,2': 7, '5,2': 8, '13,3': 1, '12,3': 2 }, m_b: { '9,2': 6, '11,2': 7, '15,3': 1, '14,3': 2, '11,3|L': 8 }, m_c: { '11,2': 6, '1,3|L': 7, '15,3': 1, '3,3': 8 },
  m_d: { '1,3|T': 6, '1,3|A': 6, '1,3|L': 7, '15,3': 1 }, m_e: { '9,3': 6, '5,2': 7, '1,3|L': 8 }, m_f: { '3,2': 6, '15,3|L': 7, '11,3|A': 1, '11,3|L': 1, '3,3': 8 },
  f_a: { '15,2': 6, '11,2|L': 7, '11,2|A': 12, '9,3': 8, '13,3': 1, '12,3': 2, '7,3': 12 }, f_b: { '5,2': 6, '15,2': 7, '1,3|L': 8, '15,3': 1, '14,3': 2 }, f_c: { '11,2': 6, '3,3|L': 7, '15,3': 8, '11,3': 1, '10,3': 2 },
  f_d: { '3,3': 6, '1,3|L': 7, '15,3': 1 }, f_e: { '9,3': 6, '1,3|L': 7, '7,3|L': 8 }, f_f: { '1,3': 6, '11,2': 7, '15,2': 8, '15,3': 1, '14,3': 2 } };
const CAR = { '7,1': 20, '13,2': 21, '1,3': 21, '7,2': 22, '11,2': 23 };
const lin = c => { c /= 255; return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4); };
async function bake(doc, table, isHead) {
  const tex = doc.getRoot().listTextures()[0]; const { data } = await sharp(Buffer.from(tex.getImage())).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const at = (u, v) => { const x = Math.min(511, Math.max(0, Math.floor(u * 512))), y = Math.min(511, Math.max(0, Math.floor(v * 512))); const i = (y * 512 + x) * 4; return [data[i], data[i + 1], data[i + 2]]; };
  const lum = c => 0.2126 * lin(c[0]) + 0.7152 * lin(c[1]) + 0.0722 * lin(c[2]);
  for (const mesh of doc.getRoot().listMeshes()) {
    const tab = table === CAR ? CAR : (mesh.getName() === 'head-mesh' ? table.h : table.b); if (!tab) continue;
    const head = mesh.getName() === 'head-mesh';
    for (const p of mesh.listPrimitives()) {
      const uv = p.getAttribute('TEXCOORD_0'), pos = p.getAttribute('POSITION'), J = p.getAttribute('JOINTS_0'), W = p.getAttribute('WEIGHTS_0'); const n = uv.getCount();
      const skin = doc.getRoot().listSkins()[0]; const jn = skin ? skin.listJoints().map(j => j.getName()) : [];
      const cell = [], P = [];
      for (let i = 0; i < n; i++) { const [u, v] = uv.getElement(i, []); cell.push(Math.floor(u * 16) + ',' + Math.floor(v * 4)); P.push(pos.getElement(i, [])); }
      // components per cell for feature detection
      const par = [...Array(n).keys()]; const f = x => par[x] === x ? x : (par[x] = f(par[x])); const U = (a, b) => { par[f(a)] = f(b); };
      const seen = {}; for (let i = 0; i < n; i++) { const k = cell[i] + '|' + P[i].map(x => x.toFixed(3)).join(','); if (seen[k] !== undefined) U(i, seen[k]); else seen[k] = i; }
      const I = p.getIndices().getArray(); for (let t = 0; t < I.length; t += 3) { const [a, b, c] = [I[t], I[t + 1], I[t + 2]]; if (cell[a] === cell[b]) U(a, b); if (cell[b] === cell[c]) U(b, c); }
      const comp = {}; for (let i = 0; i < n; i++) { const r = f(i); const c = comp[r] ||= { n: 0, z0: 9, z1: -9 }; c.n++; c.z0 = Math.min(c.z0, P[i][2]); c.z1 = Math.max(c.z1, P[i][2]); }
      const col = new Float32Array(n * 3), role = new Float32Array(n), K = new Float32Array(n);
      for (let i = 0; i < n; i++) {
        const [u, v] = uv.getElement(i, []); const c = at(u, v); const cx = Math.floor(u * 16), cy = Math.floor(v * 4); const base = at((cx + 0.5) / 16, (cy + 0.5) / 4);
        col.set([lin(c[0]), lin(c[1]), lin(c[2])], i * 3); K[i] = Math.max(0.5, Math.min(1.6, lum(c) / Math.max(1e-4, lum(base))));
        let g = 'H'; if (J && !head && table !== CAR) { const j = J.getElement(i, []), w = W.getElement(i, []); let bi = 0; for (let t = 1; t < 4; t++) if (w[t] > w[bi]) bi = t; const b = jn[j[bi]] || ''; g = b.startsWith('arm') ? 'A' : b.startsWith('leg') ? 'L' : 'T'; }
        let r = tab[cell[i] + '|' + g] ?? tab[cell[i]] ?? 0;
        if (head && r === 3) { const cc = comp[f(i)]; if (cc.n <= 12 && cc.z1 - cc.z0 < 0.02) r = 0; }
        role[i] = r;
      }
      const buf = doc.getRoot().listBuffers()[0];
      p.setAttribute('COLOR_0', doc.createAccessor().setType('VEC3').setArray(col).setBuffer(buf));
      p.setAttribute('_ROLE', doc.createAccessor().setType('SCALAR').setArray(role).setBuffer(buf));
      p.setAttribute('_K', doc.createAccessor().setType('SCALAR').setArray(K).setBuffer(buf));
      if (table !== CAR) p.setAttribute('TEXCOORD_0', null);
      const m = p.getMaterial(); if (m && table !== CAR) { const m2 = m.clone().setName('vc').setBaseColorTexture(null); p.setMaterial(m2); }
    }
  }
}
const list = JSON.parse(process.argv[2]); const out = process.argv[3];
const target = new Document(); target.createBuffer(); const scene = target.createScene('kit'); target.getRoot().setDefaultScene(scene);
for (const [name, file, keepAnim] of list) {
  const path = file.startsWith('nf:') ? NF + file.slice(3) + '.glb' : file.startsWith('kf:') ? KF + file.slice(3) + '.gltf' : file.startsWith('kr:') ? KR + file.slice(3) + '.gltf' : KC + file.slice(3) + '.gltf';
  const src = await io.read(path);
  if (!keepAnim) src.getRoot().listAnimations().forEach(a => a.dispose());
  if (HEAD[name]) await bake(src, { h: HEAD[name], b: BODY[name] });
  if (name === 'car') await bake(src, CAR);
  const roots = src.getRoot().getDefaultScene().listChildren();
  const map = mergeDocuments(target, src);
  const holder = target.createNode(name); for (const r of roots) holder.addChild(map.get(r)); scene.addChild(holder);
  for (const s of target.getRoot().listScenes()) if (s !== scene) s.dispose();
}
await target.transform(unpartition(), dedup(), prune({ keepLeaves: false, keepAttributes: true }), meshopt({ encoder: MeshoptEncoder, level: 'medium' }));
await io.write(out, target);
console.log('textures', target.getRoot().listTextures().map(t => t.getName() + ':' + t.getImage().byteLength).join(' '), 'materials', target.getRoot().listMaterials().length);
