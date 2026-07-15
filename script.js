'use strict';

// Initialize global variables
let scene, camera, renderer, clock;
let planets = [];
let state = {
  speed: 1.0,
  paused: false,
};

// Initialize the scene
function init() {
  // Create the scene
  scene = new THREE.Scene();

  // Create the camera
  camera = new THREE.PerspectiveCamera(
    75, // Field of view
    window.innerWidth / window.innerHeight, // Aspect ratio
    0.1, // Near plane
    1000 // Far plane
  );
  resetCamera();

  // Create the renderer
  renderer = new THREE.WebGLRenderer({ antialias: true });
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;
  document.getElementById('container').appendChild(renderer.domElement);

  // Add lights
  const ambientLight = new THREE.AmbientLight(0x404040, 1.5); // Soft white light
  scene.add(ambientLight);

  const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
  directionalLight.position.set(10, 20, 10);
  directionalLight.castShadow = true;
  scene.add(directionalLight);

  // Add orbital mechanics engine elements
  setupPlanets();

  // Ensure planets are visibly moving on page load
  animate();

  // Add event listeners for UI controls
  setupUIControls();

  // Resize listener
  window.addEventListener('resize', onWindowResize);

  // Initialize clock for animation timing
  clock = new THREE.Clock();
}

function setupPlanets() {
  const sunGeometry = new THREE.SphereGeometry(3, 32, 32);
  const sunMaterial = new THREE.MeshStandardMaterial({ color: 0xffd700, emissive: 0xffff00, emissiveIntensity: 1 });
  const sun = new THREE.Mesh(sunGeometry, sunMaterial);
  sun.position.set(0, 0, 0);
  sun.castShadow = true;
  scene.add(sun);

  // Planet 1
  const planetGeometry = new THREE.SphereGeometry(0.5, 32, 32);
  const planetMaterial = new THREE.MeshStandardMaterial({ color: 0x00ffcc });
  const planet1 = new THREE.Mesh(planetGeometry, planetMaterial);
  planet1.castShadow = true;
  scene.add(planet1);

  planets.push({
    mesh: planet1,
    orbitRadius: 10,
    orbitSpeed: 1,
    orbitAngle: Math.random() * Math.PI * 2,
  });

  // Planet 2
  const planet2 = new THREE.Mesh(planetGeometry, planetMaterial);
  planet2.scale.set(1.2, 1.2, 1.2);
  planet2.castShadow = true;
  scene.add(planet2);

  planets.push({
    mesh: planet2,
    orbitRadius: 15,
    orbitSpeed: 0.5,
    orbitAngle: Math.random() * Math.PI * 2,
  });

  // Ensure initial position is displayed immediately
  updatePlanets();
}

function setupUIControls() {
  const speedSlider = document.getElementById('speed');
  const speedVal = document.getElementById('speed-val');

  speedSlider.addEventListener('input', (e) => {
    state.speed = parseFloat(e.target.value);
    speedVal.textContent = state.speed.toFixed(1);
  });

  const resetCameraButton = document.getElementById('reset-camera');
  resetCameraButton.addEventListener('click', () => {
    resetCamera();
  });

  const pauseResumeButton = document.getElementById('pause-resume');
  pauseResumeButton.addEventListener('click', () => {
    state.paused = !state.paused;
    pauseResumeButton.textContent = state.paused ? 'Resume' : 'Pause';
    if (!state.paused) {
      animate(); // Restart animation loop if resumed
    }
  });

  const restartButton = document.getElementById('restart-simulation');
  restartButton.addEventListener('click', () => {
    planets = [];
    setupPlanets();
    state.paused = false;
    pauseResumeButton.textContent = 'Pause';
    animate(); // Restart animation loop after restart
  });
}

function resetCamera() {
  camera.position.set(0, 10, 25);
  camera.lookAt(0, 0, 0);
  renderer.render(scene, camera);
}

function updatePlanets() {
  planets.forEach((planet) => {
    planet.mesh.position.x = planet.orbitRadius * Math.cos(planet.orbitAngle);
    planet.mesh.position.z = planet.orbitRadius * Math.sin(planet.orbitAngle);
  });
}

function onWindowResize() {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.render(scene, camera); // Redraw after resize
}

function animate() {
  if (!state.paused) {
    const delta = clock.getDelta();

    planets.forEach((planet) => {
      planet.orbitAngle += delta * planet.orbitSpeed * state.speed;
      planet.mesh.position.x = planet.orbitRadius * Math.cos(planet.orbitAngle);
      planet.mesh.position.z = planet.orbitRadius * Math.sin(planet.orbitAngle);
    });

    renderer.render(scene, camera);

    requestAnimationFrame(animate);
  }
}

// Ensure canvas is ready and sized before rendering
window.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('container');
  if (container) {
    container.style.width = `${window.innerWidth}px`;
    container.style.height = `${window.innerHeight}px`;
  }
  init();
});