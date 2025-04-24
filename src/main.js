import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import * as CANNON from 'cannon-es';
import { createBall } from './ball.js';
import { setupEventListeners } from './controls.js';

// Scene setup
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x1a1a2e); // Dark blue background

// Camera setup
const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 5, 10);

// Renderer setup
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
renderer.shadowMap.enabled = true;
document.body.appendChild(renderer.domElement);

// Controls
const controls = new OrbitControls(camera, renderer.domElement);
controls.enableDamping = true;
controls.dampingFactor = 0.05;

// Lighting
const ambientLight = new THREE.AmbientLight(0x404040, 1.2);
scene.add(ambientLight);

// Main directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 1.2);
directionalLight.position.set(10, 20, 10);
directionalLight.castShadow = true;
directionalLight.shadow.mapSize.width = 2048;
directionalLight.shadow.mapSize.height = 2048;
directionalLight.shadow.camera.near = 0.5;
directionalLight.shadow.camera.far = 50;
directionalLight.shadow.camera.left = -20;
directionalLight.shadow.camera.right = 20;
directionalLight.shadow.camera.top = 20;
directionalLight.shadow.camera.bottom = -20;
scene.add(directionalLight);

// Add a subtle blue accent light
const blueLight = new THREE.PointLight(0x4cc9f0, 0.8, 50);
blueLight.position.set(-10, 15, -10);
scene.add(blueLight);

// Add a subtle purple accent light
const purpleLight = new THREE.PointLight(0x7209b7, 0.8, 50);
purpleLight.position.set(10, 15, 10);
scene.add(purpleLight);

// Physics world setup
const world = new CANNON.World({
    gravity: new CANNON.Vec3(0, -9.8, 0)
});
world.broadphase = new CANNON.SAPBroadphase(world);
world.allowSleep = true;

// Ground
const groundGeometry = new THREE.PlaneGeometry(30, 30);
const groundMaterial = new THREE.MeshStandardMaterial({
    color: 0x16213e,
    roughness: 0.7,
    metalness: 0.3
});
const ground = new THREE.Mesh(groundGeometry, groundMaterial);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

// Physics ground
const groundShape = new CANNON.Plane();
const groundBody = new CANNON.Body({
    mass: 0, // Mass 0 makes it static
    shape: groundShape
});
groundBody.quaternion.setFromEuler(-Math.PI / 2, 0, 0);
world.addBody(groundBody);

// Walls to keep balls from falling off
function createWall(x, y, z, width, height, depth) {
    // Visual wall
    const wallGeometry = new THREE.BoxGeometry(width, height, depth);
    const wallMaterial = new THREE.MeshStandardMaterial({
        color: 0x4361ee,
        transparent: true,
        opacity: 0.3,
        roughness: 0.2,
        metalness: 0.8
    });
    const wall = new THREE.Mesh(wallGeometry, wallMaterial);
    wall.position.set(x, y, z);
    wall.castShadow = true;
    wall.receiveShadow = true;
    scene.add(wall);

    // Physics wall
    const wallShape = new CANNON.Box(new CANNON.Vec3(width/2, height/2, depth/2));
    const wallBody = new CANNON.Body({
        mass: 0,
        shape: wallShape
    });
    wallBody.position.set(x, y, z);
    world.addBody(wallBody);
}

// Create walls
const wallHeight = 2;
const wallThickness = 0.5;
const groundSize = 30;

// Back wall
createWall(0, wallHeight/2, -groundSize/2, groundSize, wallHeight, wallThickness);
// Front wall
createWall(0, wallHeight/2, groundSize/2, groundSize, wallHeight, wallThickness);
// Left wall
createWall(-groundSize/2, wallHeight/2, 0, wallThickness, wallHeight, groundSize);
// Right wall
createWall(groundSize/2, wallHeight/2, 0, wallThickness, wallHeight, groundSize);

// Store all balls
const balls = [];

// Function to add a new ball
function addBall() {
    const radius = Math.random() * 0.5 + 0.2; // Random radius between 0.2 and 0.7
    const position = {
        x: (Math.random() - 0.5) * 10,
        y: 5 + Math.random() * 5,
        z: (Math.random() - 0.5) * 10
    };

    // Modern color palette
    const colorPalette = [
        0x4361ee, // Blue
        0x3a0ca3, // Deep purple
        0x7209b7, // Purple
        0xf72585, // Pink
        0x4cc9f0, // Cyan
        0x480ca8, // Indigo
        0xb5179e, // Magenta
        0x560bad, // Violet
        0x4895ef, // Light blue
        0xf15bb5  // Light pink
    ];

    const colorIndex = Math.floor(Math.random() * colorPalette.length);
    const color = new THREE.Color(colorPalette[colorIndex]);
    const bounciness = parseFloat(document.getElementById('bounce').value);

    const ball = createBall(radius, position, color, bounciness, scene, world);
    balls.push(ball);
}

// Add initial balls
for (let i = 0; i < 5; i++) {
    addBall();
}

// Set up event listeners
setupEventListeners(addBall, balls, world, camera, renderer);

// Update physics and render
const timeStep = 1 / 60;
function animate() {
    requestAnimationFrame(animate);

    // Update physics
    world.step(timeStep);

    // Update ball positions
    balls.forEach(ball => {
        ball.mesh.position.copy(ball.body.position);
        ball.mesh.quaternion.copy(ball.body.quaternion);
    });

    controls.update();
    renderer.render(scene, camera);
}

// Handle window resize
window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

// Update gravity when slider changes
document.getElementById('gravity').addEventListener('input', (e) => {
    const gravityValue = parseFloat(e.target.value);
    document.getElementById('gravity-value').textContent = gravityValue.toFixed(1);
    world.gravity.set(0, -gravityValue, 0);
});

// Update bounce value display
document.getElementById('bounce').addEventListener('input', (e) => {
    document.getElementById('bounce-value').textContent = parseFloat(e.target.value).toFixed(2);
});

// Start animation loop
animate();
