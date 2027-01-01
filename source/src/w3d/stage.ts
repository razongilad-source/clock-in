// A small turntable for the character creator, and portrait snapshots for the Me card.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Human, HumanLook, Sources } from './human';
import { IOS, blob } from './core';

export class AvatarStage {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera = new THREE.PerspectiveCamera(26, 1, 0.1, 30);
  human: Human;
  spin = 0.35;
  private target = 0.35;
  private raf = 0;
  private last = 0;
  private dragging = false;
  private w = 1;
  private h = 1;
  close = false; // portrait framing
  autoSpin = true; // the creator's slow turntable; off when the character talks to you
  view: 'full' | 'bust' = 'full';
  constructor(public canvas: HTMLCanvasElement, src: Sources, look: HumanLook) {
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
    this.renderer.setPixelRatio(Math.min(IOS ? 1.5 : 2, window.devicePixelRatio || 1));
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    // iPhones skip the generated environment lighting (a heavy GPU job) and get a brighter sky light instead
    if (!IOS) {
      const pm = new THREE.PMREMGenerator(this.renderer);
      this.scene.environment = pm.fromScene(new RoomEnvironment(), 0.04).texture;
      this.scene.environmentIntensity = 0.45;
      pm.dispose();
    }
    this.scene.add(new THREE.HemisphereLight('#fff6ea', '#9c8fb5', IOS ? 1.35 : 0.9));
    const key = new THREE.DirectionalLight('#fff1dc', 2.4);
    key.position.set(-2, 4, 4);
    key.castShadow = true;
    key.shadow.mapSize.set(1024, 1024);
    Object.assign(key.shadow.camera, { left: -1.5, right: 1.5, top: 2.5, bottom: -0.5 });
    key.shadow.radius = 4;
    this.scene.add(key);
    const rim = new THREE.DirectionalLight('#c9b8ff', 1.6);
    rim.position.set(3, 3, -3);
    this.scene.add(rim);
    const disc = new THREE.Mesh(new THREE.CircleGeometry(0.75, 48), new THREE.MeshStandardMaterial({ color: '#ffd84d', roughness: 0.6 }));
    disc.rotation.x = -Math.PI / 2;
    disc.receiveShadow = true;
    this.scene.add(disc);
    const sh = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 1.1), new THREE.MeshBasicMaterial({ map: blob(), transparent: true, depthWrite: false, opacity: 0.5 }));
    sh.rotation.x = -Math.PI / 2;
    sh.position.y = 0.003;
    this.scene.add(sh);
    this.human = new Human(src, look);
    this.human.play('Idle_Calm', 0);
    this.human.onDressed = () => this.human.play('Idle_Calm', 0);
    this.scene.add(this.human.root);
    canvas.style.touchAction = 'none';
    let px = 0;
    canvas.addEventListener('pointerdown', (e) => { this.dragging = true; px = e.clientX; canvas.setPointerCapture(e.pointerId); });
    canvas.addEventListener('pointermove', (e) => { if (!this.dragging) return; this.target += (e.clientX - px) * 0.012; px = e.clientX; });
    const up = () => { this.dragging = false; };
    canvas.addEventListener('pointerup', up);
    canvas.addEventListener('pointercancel', up);
  }
  resize(w: number, h: number) {
    this.w = w;
    this.h = h;
    this.renderer.setSize(w, h, false);
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
  }
  setLook(look: HumanLook) { this.human.setLook(look); this.human.play('Idle_Calm', 0); }
  private frame() {
    const head = this.close;
    const bust = !head && this.view === 'bust';
    const ty = head ? 1.62 : bust ? 1.46 : 1.0, dist = head ? 1.6 : bust ? 2.5 : 5.0;
    this.camera.position.set(0, ty + (head ? 0.05 : 0.35), dist);
    this.camera.lookAt(0, ty, 0);
  }
  start() {
    const loop = (now: number) => {
      const dt = Math.min(0.05, (now - (this.last || now)) / 1000);
      this.last = now;
      if (!this.dragging) { if (this.autoSpin) this.target += dt * 0.25; else this.target += (Math.round(this.target / (Math.PI * 2)) * Math.PI * 2 - this.target) * Math.min(1, dt * 1.2); }
      this.spin += (this.target - this.spin) * Math.min(1, dt * 8);
      this.human.root.rotation.y = this.spin;
      this.human.update(dt);
      this.frame();
      this.renderer.render(this.scene, this.camera);
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  stop() { cancelAnimationFrame(this.raf); this.last = 0; }
  // a small head-and-shoulders picture for the Me card
  portrait(size = 240) {
    const keep = { w: this.w, h: this.h, close: this.close, spin: this.spin };
    this.close = true;
    this.human.root.rotation.y = 0.25;
    this.renderer.setPixelRatio(1);
    this.resize(size, Math.round(size * 1.2));
    this.human.update(0);
    this.camera.position.set(0, 1.60, 1.95);
    this.camera.lookAt(0, 1.49, 0);
    this.renderer.render(this.scene, this.camera);
    const url = this.canvas.toDataURL('image/webp', 0.85);
    this.close = keep.close;
    this.renderer.setPixelRatio(Math.min(2, window.devicePixelRatio || 1));
    this.resize(keep.w, keep.h);
    return url;
  }
  dispose() { this.stop(); this.renderer.dispose(); this.renderer.forceContextLoss(); }
}
