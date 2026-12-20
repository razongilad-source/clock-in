// Loads the packed CC0 model kit (one .glb) and hands out cheap clones.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { clone as skClone } from 'three/examples/jsm/utils/SkeletonUtils.js';

export type Kit = {
  get: (name: string, scale?: number) => THREE.Group;
  has: (name: string) => boolean;
  clips: THREE.AnimationClip[];
  raw: Map<string, THREE.Object3D>;
};

// KayKit / Kenney pieces are modelled at roughly 1.47 units per metre.
export const KK = 0.68;

export async function loadKit(url: string): Promise<Kit> {
  const loader = new GLTFLoader();
  loader.setMeshoptDecoder(MeshoptDecoder);
  const gltf = await loader.loadAsync(url);
  const raw = new Map<string, THREE.Object3D>();
  for (const c of gltf.scene.children) raw.set(c.name, c);
  gltf.scene.traverse((o) => {
    const m = o as THREE.Mesh;
    if (!m.isMesh) return;
    m.castShadow = true;
    m.receiveShadow = true;
    const mat = m.material as THREE.MeshStandardMaterial;
    if (mat && mat.map) {
      mat.map.anisotropy = 4;
      mat.map.colorSpace = THREE.SRGBColorSpace;
    }
  });
  const get = (name: string, scale = KK) => {
    const src = raw.get(name);
    if (!src) throw new Error('kit: missing ' + name);
    let skinned = false;
    src.traverse((o) => { if ((o as THREE.SkinnedMesh).isSkinnedMesh) skinned = true; });
    const c = (skinned ? skClone(src) : src.clone(true)) as THREE.Group;
    c.position.set(0, 0, 0);
    c.rotation.set(0, 0, 0);
    c.scale.setScalar(scale);
    const g = new THREE.Group();
    g.name = name;
    g.add(c);
    return g;
  };
  return { get, has: (n) => raw.has(n), clips: gltf.animations, raw };
}

// Place helper: put a kit piece at x,z (metres) with rotation (deg) and optional y.
export function put(parent: THREE.Object3D, o: THREE.Object3D, x: number, z: number, rotDeg = 0, y = 0) {
  o.position.set(x, y, z);
  o.rotation.y = (rotDeg * Math.PI) / 180;
  parent.add(o);
  return o;
}

export function footprint(o: THREE.Object3D) {
  o.updateMatrixWorld(true);
  return new THREE.Box3().setFromObject(o);
}
