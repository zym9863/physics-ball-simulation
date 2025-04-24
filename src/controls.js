import * as THREE from 'three';
import * as CANNON from 'cannon-es';

/**
 * Sets up event listeners for user interaction
 * @param {Function} addBall - Function to add a new ball
 * @param {Array} balls - Array of ball objects
 * @param {CANNON.World} world - Physics world
 * @param {THREE.Camera} camera - Three.js camera
 * @param {THREE.WebGLRenderer} renderer - Three.js renderer
 */
export function setupEventListeners(addBall, balls, world, camera, renderer) {
    // Add ball button
    document.getElementById('add-ball').addEventListener('click', addBall);

    // Reset simulation button
    document.getElementById('reset').addEventListener('click', () => {
        // Remove all balls from the scene and physics world
        balls.forEach(ball => {
            ball.mesh.geometry.dispose();
            ball.mesh.material.dispose();
            ball.mesh.removeFromParent();
            world.removeBody(ball.body);
        });
        
        // Clear the balls array
        balls.length = 0;
        
        // Add new initial balls
        for (let i = 0; i < 5; i++) {
            addBall();
        }
    });

    // Raycaster for ball interaction
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    // Handle mouse click on balls
    renderer.domElement.addEventListener('click', (event) => {
        // Calculate mouse position in normalized device coordinates
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Update the raycaster
        raycaster.setFromCamera(mouse, camera);

        // Get all intersected objects
        const ballMeshes = balls.map(ball => ball.mesh);
        const intersects = raycaster.intersectObjects(ballMeshes);

        if (intersects.length > 0) {
            // Find the clicked ball
            const clickedMesh = intersects[0].object;
            const clickedBall = balls.find(ball => ball.mesh === clickedMesh);
            
            if (clickedBall) {
                // Apply an impulse force in the direction away from the camera
                const impulseStrength = 10 * clickedBall.body.mass;
                const impulseDir = new CANNON.Vec3();
                
                // Get direction from camera to ball
                const cameraDir = new THREE.Vector3();
                camera.getWorldDirection(cameraDir);
                
                // Convert THREE vector to CANNON vector
                impulseDir.set(cameraDir.x, cameraDir.y, cameraDir.z);
                impulseDir.scale(impulseStrength, impulseDir);
                
                // Apply the impulse
                clickedBall.body.applyImpulse(impulseDir);
            }
        }
    });
}
