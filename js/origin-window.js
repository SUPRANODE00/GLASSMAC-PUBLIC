// Synthetic 3D origin window — no real coordinates, no radio, no network beacon.
// Three.js loaded from CDN; everything else is generated in-memory.
import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x0b0f0d);

const camera = new THREE.PerspectiveCamera(60, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 1.5, 4);

const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.xr.enabled = true;
document.getElementById("origin-window").appendChild(renderer.domElement);

const axis = new THREE.Line(
  new THREE.BufferGeometry().setFromPoints([
    new THREE.Vector3(0, -2, 0),
    new THREE.Vector3(0, 2, 0),
  ]),
  new THREE.LineBasicMaterial({ color: 0x1f4d36 })
);
scene.add(axis);

const shuttle = new THREE.Group();
const body = new THREE.Mesh(
  new THREE.CapsuleGeometry(0.25, 0.9, 4, 8),
  new THREE.MeshStandardMaterial({ color: 0xd9ffe6, metalness: 0.3, roughness: 0.6 })
);
body.rotation.z = Math.PI / 2;
shuttle.add(body);
const wing = new THREE.Mesh(
  new THREE.BoxGeometry(0.9, 0.02, 0.35),
  new THREE.MeshStandardMaterial({ color: 0x1f4d36 })
);
wing.position.y = -0.1;
shuttle.add(wing);
shuttle.position.set(0, 0.4, 0);
scene.add(shuttle);

scene.add(new THREE.AmbientLight(0xffffff, 0.4));
const key = new THREE.DirectionalLight(0xd9ffe6, 1.2);
key.position.set(2, 3, 2);
scene.add(key);

if ("xr" in navigator) {
  const vrBtn = document.createElement("button");
  vrBtn.textContent = "ENTER VR (synthetic)";
  vrBtn.style.cssText = "position:fixed;bottom:1rem;left:1rem;padding:.5rem 1rem;background:#121a16;color:#d9ffe6;border:1px solid #1f4d36;font-family:monospace;";
  vrBtn.onclick = async () => {
    const session = await navigator.xr.requestSession("immersive-vr");
    renderer.xr.setSession(session);
  };
  document.body.appendChild(vrBtn);
}

renderer.setAnimationLoop(() => {
  shuttle.rotation.y += 0.005;
  renderer.render(scene, camera);
});

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});
