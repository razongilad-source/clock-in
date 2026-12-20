// Entry for the separately built world bundle (world.js); the app loads it only when the world opens.
import { World3D, preload } from './world';
import { AvatarStage } from './stage';
import { loadPeople } from './human';

const lib = { World3D, AvatarStage, preload, loadPeople };
export type WorldLib = typeof lib;
(window as unknown as { ClockWorld: WorldLib }).ClockWorld = lib;
