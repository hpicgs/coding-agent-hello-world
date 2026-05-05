import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';

const canvas = document.getElementById('canvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setPixelRatio(window.devicePixelRatio);
renderer.shadowMap.enabled = true;

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0d0d0d);
scene.fog = new THREE.Fog(0x0d0d0d, 8, 20);

const camera = new THREE.PerspectiveCamera(60, 1, 0.1, 100);
camera.position.set(0, 1.5, 5);

const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.dampingFactor = 0.05;
controls.minDistance = 2;
controls.maxDistance = 12;

// Geometry: torus knot — visually interesting, single draw call
const geometry = new THREE.TorusKnotGeometry(1, 0.35, 200, 32);
const material = new THREE.MeshStandardMaterial({
  color: 0x4488ff,
  roughness: 0.3,
  metalness: 0.6,
});
const mesh = new THREE.Mesh(geometry, material);
mesh.castShadow = true;
scene.add(mesh);

// Floor to receive shadow and ground the scene
const floor = new THREE.Mesh(
  new THREE.CircleGeometry(4, 64),
  new THREE.MeshStandardMaterial({ color: 0x111111, roughness: 0.8 })
);
floor.rotation.x = -Math.PI / 2;
floor.position.y = -1.8;
floor.receiveShadow = true;
scene.add(floor);

// Key light
const keyLight = new THREE.PointLight(0xffffff, 80, 20);
keyLight.position.set(4, 5, 4);
keyLight.castShadow = true;
scene.add(keyLight);

// Rim light (blue tint from behind)
const rimLight = new THREE.PointLight(0x2244ff, 30, 15);
rimLight.position.set(-3, 2, -4);
scene.add(rimLight);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));

function resize() {
  const w = canvas.clientWidth;
  const h = canvas.clientHeight;
  if (renderer.domElement.width !== w || renderer.domElement.height !== h) {
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  }
}

let lastTime = 0;
function animate(time) {
  requestAnimationFrame(animate);
  resize();
  const t = time * 0.001;
  // Slow auto-rotation; user orbit overrides via OrbitControls
  mesh.rotation.x = t * 0.3;
  mesh.rotation.y = t * 0.5;
  controls.update();
  renderer.render(scene, camera);
}

requestAnimationFrame(animate);
