import React, { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

function Particles({ imageSrc }) {
  const particlesRef = useRef();
  const mouseRef = useRef({ x: 0, y: 0 });
  const mouseTimeoutRef = useRef();
  const { gl } = useThree();

  const [positions, setPositions] = useState([]);
  const [originalPositions, setOriginalPositions] = useState([]);
  const [colors, setColors] = useState([]);
  const [velocities, setVelocities] = useState([]);
  const [isMouseMoving, setIsMouseMoving] = useState(false);

  useEffect(() => {
    if (!imageSrc) return;

    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;

    img.onload = () => {
      const canvas = document.createElement("canvas");
      const context = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      context.drawImage(img, 0, 0, img.width, img.height);

      const imageData = context.getImageData(0, 0, img.width, img.height).data;
      const posArray = [];
      const colArray = [];
      const velArray = [];
      const particleDensity = 2;

      for (let y = 0; y < img.height; y += particleDensity) {
        for (let x = 0; x < img.width; x += particleDensity) {
          const index = (y * img.width + x) * 4;
          const r = imageData[index] / 255;
          const g = imageData[index + 1] / 255;
          const b = imageData[index + 2] / 255;
          const a = imageData[index + 3] / 255;

          if (a > 0) {
            const posX = (x - img.width / 2) * 0.1;
            const posY = -(y - img.height / 2) * 0.1;
            const posZ = 0;

            posArray.push(posX, posY, posZ);
            colArray.push(r, g, b);
            velArray.push(0, 0, 0);
          }
        }
      }

      const positionsArray = new Float32Array(posArray);
      const colorsArray = new Float32Array(colArray);
      const velocitiesArray = new Float32Array(velArray);

      setPositions(positionsArray.slice());
      setOriginalPositions(positionsArray.slice());
      setColors(colorsArray);
      setVelocities(velocitiesArray);
    };
  }, [imageSrc]);

  useEffect(() => {
    const handleMouseMove = (event) => {
      const rect = gl.domElement.getBoundingClientRect();
      mouseRef.current.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      mouseRef.current.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

      setIsMouseMoving(true);
      clearTimeout(mouseTimeoutRef.current);
      mouseTimeoutRef.current = setTimeout(() => {
        setIsMouseMoving(false);
      }, 150);
    };

    gl.domElement.addEventListener("mousemove", handleMouseMove);

    return () => {
      gl.domElement.removeEventListener("mousemove", handleMouseMove);
      clearTimeout(mouseTimeoutRef.current);
    };
  }, [gl]);

  useFrame(() => {
    if (particlesRef.current && positions.length > 0) {
      const positionsAttribute =
        particlesRef.current.geometry.attributes.position;
      const positionsArray = positionsAttribute.array;

      const mouseVector = new THREE.Vector3(
        mouseRef.current.x * 25,
        mouseRef.current.y * 25,
        0
      );

      for (let i = 0; i < positionsArray.length; i += 3) {
        const originalX = originalPositions[i];
        const originalY = originalPositions[i + 1];
        const originalZ = originalPositions[i + 2];

        const currentX = positionsArray[i];
        const currentY = positionsArray[i + 1];
        const currentZ = positionsArray[i + 2];

        const particleVector = new THREE.Vector3(currentX, currentY, currentZ);
        const distance = particleVector.distanceTo(mouseVector);

        if (isMouseMoving && distance < 15) {
          // Scatter particles away from mouse
          const direction = particleVector.clone().sub(mouseVector).normalize();
          const force = Math.max(0, (15 - distance) / 15) * 0.8;

          velocities[i] += direction.x * force;
          velocities[i + 1] += direction.y * force;
          velocities[i + 2] += direction.z * force * 0.2;
        } else {
          // Return to original position
          const returnForce = 0.02;
          const dampening = 0.95;

          velocities[i] += (originalX - currentX) * returnForce;
          velocities[i + 1] += (originalY - currentY) * returnForce;
          velocities[i + 2] += (originalZ - currentZ) * returnForce;

          velocities[i] *= dampening;
          velocities[i + 1] *= dampening;
          velocities[i + 2] *= dampening;
        }

        // Apply velocity
        positionsArray[i] += velocities[i];
        positionsArray[i + 1] += velocities[i + 1];
        positionsArray[i + 2] += velocities[i + 2];
      }

      positionsAttribute.needsUpdate = true;

      // Slow rotation
      // particlesRef.current.rotation.y += 0.002;
    }
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        {positions.length > 0 && (
          <>
            <bufferAttribute
              attach="attributes-position"
              array={positions}
              itemSize={3}
              count={positions.length / 3}
            />
            <bufferAttribute
              attach="attributes-color"
              array={colors}
              itemSize={3}
              count={colors.length / 3}
            />
          </>
        )}
      </bufferGeometry>
      <pointsMaterial size={0.3} vertexColors transparent sizeAttenuation />
    </points>
  );
}

export default Particles;
