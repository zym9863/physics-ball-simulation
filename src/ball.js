import * as THREE from 'three';
import * as CANNON from 'cannon-es';

/**
 * Creates a ball with both visual and physics components
 * @param {number} radius - Radius of the ball
 * @param {Object} position - Position {x, y, z}
 * @param {THREE.Color} color - Color of the ball
 * @param {number} bounciness - Restitution coefficient (0-1)
 * @param {THREE.Scene} scene - Three.js scene to add the ball to
 * @param {CANNON.World} world - Physics world to add the ball to
 * @returns {Object} - Object containing mesh and body
 */
export function createBall(radius, position, color, bounciness, scene, world) {
    // Create Three.js visual ball
    const geometry = new THREE.SphereGeometry(radius, 32, 32);
    const material = new THREE.MeshStandardMaterial({
        color: color,
        roughness: 0.2,
        metalness: 0.8,
        envMapIntensity: 1.0
    });
    const mesh = new THREE.Mesh(geometry, material);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    mesh.position.set(position.x, position.y, position.z);
    scene.add(mesh);

    // Create Cannon.js physics ball
    const shape = new CANNON.Sphere(radius);
    const body = new CANNON.Body({
        mass: radius * 5, // Mass proportional to size
        shape: shape,
        position: new CANNON.Vec3(position.x, position.y, position.z),
        material: new CANNON.Material({
            friction: 0.3,
            restitution: bounciness
        })
    });

    // Add some random initial velocity
    const velocityMagnitude = 2;
    body.velocity.set(
        (Math.random() - 0.5) * velocityMagnitude,
        0,
        (Math.random() - 0.5) * velocityMagnitude
    );

    // Add some random angular velocity (spin)
    const angularVelocityMagnitude = 1;
    body.angularVelocity.set(
        (Math.random() - 0.5) * angularVelocityMagnitude,
        (Math.random() - 0.5) * angularVelocityMagnitude,
        (Math.random() - 0.5) * angularVelocityMagnitude
    );

    // Add to physics world
    world.addBody(body);

    // Return both visual and physics objects
    return {
        mesh: mesh,
        body: body,
        radius: radius
    };
}
