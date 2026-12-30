// Shared sizes and types of the player's home (built in apartment.ts).
// 1 unit = 1 metre. Back wall at z = 0, the open (cut) side faces +z, floor at y = 0.
import * as THREE from 'three';
import { CanvasTex } from './core';

export const AW = 11.5; // apartment width
export const GW = 7; // garage width
export const T = 0.22; // wall thickness
export const GX = AW + T; // garage starts here
export const TW = GX + GW; // total width
export const D = 5.5; // depth
export const WALL = 2.75; // wall height

// seat: furniture that is pulled out before sitting and scooted in after (desk chair, stool); pull: how far
export type Glow = { light: THREE.PointLight; halo: THREE.Sprite; max: number; k?: number };
export type Spot = { x: number; z: number; face: number; y?: number; pose?: string; seat?: THREE.Object3D; pull?: number };
export type House = {
  root: THREE.Group;
  spots: Record<string, Spot>;
  tv: CanvasTex;
  monitor: CanvasTex;
  lamps: THREE.PointLight[];
  car: THREE.Group;
  paintCar: (hex: string) => void;
  setTime: (mode: 'day' | 'dusk' | 'night') => void;
  blocks: { x0: number; x1: number; z0: number; z1: number }[];
  setUnlocked: (ids: Set<string>) => void;
  wallscreen: CanvasTex;
  bed: BedInfo;
  glows: Glow[]; // the visible halo of each lamp
  door: THREE.Object3D; // the leaf between the apartment and the garage (swings into the apartment)
  setRoll: (open: number) => void; // the garage roll-up door, 0 closed .. 1 fully up
  stove: Stove;
  unlockBlocks: () => { x0: number; x1: number; z0: number; z1: number }[];
};
// the range: the pan (its handle points at the cook), the food in it and the glowing burner under it
export type Stove = { pan: THREE.Group; food: THREE.Mesh; burner: THREE.Mesh; handle: THREE.Object3D };
// the bed in world coordinates: frame edges, mattress top, and the two pillows (the head dents the right one)
export type BedInfo = { x0: number; x1: number; z0: number; z1: number; top: number; pillows: THREE.Mesh[] };

export function at<O extends THREE.Object3D>(parent: THREE.Object3D, o: O, x: number, y: number, z: number, rotDeg = 0): O {
  o.position.set(x, y, z);
  o.rotation.y = (rotDeg * Math.PI) / 180;
  parent.add(o);
  return o;
}
