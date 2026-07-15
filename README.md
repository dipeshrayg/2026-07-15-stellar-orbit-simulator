# Stellar Orbit Simulator

## Overview

The **Stellar Orbit Simulator** is an interactive 3D simulation of orbital mechanics in a star system. It provides a mesmerizing visualization of celestial objects, such as the Sun and planets, and allows users to explore their movement in a dynamic and engaging way.

This project is built using [Three.js](https://threejs.org/), a powerful JavaScript library for creating 3D graphics on the web. The simulation runs entirely in your browser, with no additional software or libraries required. The visual identity is futuristic, featuring a dark background, vivid neon accents, and a clean, modern interface.

## Features

- **Time Controls**: Adjust the simulation speed to view the orbital motion at different rates.
- **Camera Manipulation**: Interact with the camera to explore the stellar system from different perspectives.
- **Realistic Lighting**: Simulates ambient and directional lighting for a more immersive experience.
- **Dynamic Orbital Mechanics**: Watch planets orbit the Sun in real time with realistic animations based on orbital principles.

## How to Run the Project

1. **Clone or Download the Repository**:
   ```sh
   git clone <repository-url>
   cd stellar-orbit-simulator
   ```

2. **Open the Application**:
   - Simply open the `index.html` file in any modern browser (Google Chrome, Firefox, Edge, etc.).
   - No installation or setup is required; everything runs directly in your browser.

3. **Compatibility**:
   - This project is best viewed on a desktop or laptop with WebGL-enabled browsers.

## Controls

The **Stellar Orbit Simulator** provides an intuitive user interface that lets you control various aspects of the simulation:

### 1. Simulation Speed
- **Slider**: A range slider allows you to adjust the speed of the simulation from 0.1x to 5.0x.
- **Effect**: As you increase the speed, the planets will orbit faster around the Sun. Slowing down the speed will allow for a more detailed observation of their motion.

### 2. Camera Controls
- **Reset Camera**: A button to reset the camera to its default position and focus on the Sun.
- **Mouse Interaction**:
  - **Drag**: Rotate the camera around the scene.
  - **Scroll Wheel**: Zoom in and out to explore the system at different scales.

## What It Demonstrates

This project showcases the following key concepts:

1. **Orbital Mechanics**:
   - Simulates circular orbits with varying radii and speeds.
   - Demonstrates how celestial bodies move in predictable patterns.

2. **3D Graphics with Three.js**:
   - Lighting simulation using AmbientLight and DirectionalLight.
   - Dynamic 3D objects with realistic materials and shadows.

3. **User Interaction**:
   - Interactive UI components such as sliders and buttons.
   - Real-time updates to simulation parameters based on user inputs.

4. **WebGL Performance**:
   - Efficient rendering of 3D scenes using WebGL.
   - Smooth animations powered by `requestAnimationFrame`.

## Technical Details

- **Rendering Engine**: Three.js with WebGLRenderer.
- **Lighting**: Ambient and directional lighting to enhance depth and realism.
- **UI**: Basic HTML/CSS and native JavaScript for interactivity.
- **Orbital Mechanics**: Circular motion simulation using trigonometric functions and delta time calculations.
- **Responsive Design**: The app is fully responsive and adapts to window resizing.

## License
This project is licensed under the MIT License. You are free to use, modify, and distribute it as long as proper credit is given.

---

Enjoy exploring the wonders of the cosmic dance!
