// import React, { useRef, useState, useEffect } from "react";
// import * as THREE from "three";
// import { useFrame, useThree } from "@react-three/fiber";

// function Particles({ imageSrc }) {
//   const particlesRef = useRef();
//   const mouseTimeoutRef = useRef();
//   const { camera, gl } = useThree();

//   const [positions, setPositions] = useState(new Float32Array());
//   const [originalPositions, setOriginalPositions] = useState(
//     new Float32Array()
//   );
//   const [colors, setColors] = useState(new Float32Array());
//   const [velocities, setVelocities] = useState(new Float32Array());
//   const [isMouseMoving, setIsMouseMoving] = useState(false);

//   // Mouse in NDC (-1 to +1)
//   const mouse = useRef(new THREE.Vector2());
//   const raycaster = useRef(new THREE.Raycaster());
//   const plane = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0)); // Z=0 plane
//   const mouseWorld = useRef(new THREE.Vector3());

//   // Load image and generate particles
//   useEffect(() => {
//     if (!imageSrc) return;

//     const img = new Image();
//     img.crossOrigin = "Anonymous";
//     img.src = imageSrc;

//     img.onload = () => {
//       const canvas = document.createElement("canvas");
//       const ctx = canvas.getContext("2d");
//       canvas.width = img.width;
//       canvas.height = img.height;
//       ctx.drawImage(img, 0, 0);

//       const imageData = ctx.getImageData(0, 0, img.width, img.height).data;
//       const pos = [];
//       const col = [];
//       const vel = [];
//       const density = 2; // Lower = more particles

//       for (let y = 0; y < img.height; y += density) {
//         for (let x = 0; x < img.width; x += density) {
//           const i = (y * img.width + x) * 4;
//           const a = imageData[i + 3] / 255;
//           if (a > 0.1) {
//             const px = (x - img.width / 2) * 0.1;
//             const py = -(y - img.height / 2) * 0.1;
//             pos.push(px, py, 0);
//             col.push(
//               imageData[i] / 255,
//               imageData[i + 1] / 255,
//               imageData[i + 2] / 255
//             );
//             vel.push(0, 0, 0);
//           }
//         }
//       }

//       const posArray = new Float32Array(pos);
//       const colArray = new Float32Array(col);
//       const velArray = new Float32Array(vel);

//       setPositions(posArray);
//       setOriginalPositions(posArray.slice());
//       setColors(colArray);
//       setVelocities(velArray);
//     };
//   }, [imageSrc]);

//   // Mouse move handler
//   useEffect(() => {
//     const handleMouseMove = (e) => {
//       const rect = gl.domElement.getBoundingClientRect();
//       mouse.current.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
//       mouse.current.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

//       setIsMouseMoving(true);
//       clearTimeout(mouseTimeoutRef.current);
//       mouseTimeoutRef.current = setTimeout(() => setIsMouseMoving(false), 150);
//     };

//     gl.domElement.addEventListener("pointermove", handleMouseMove); // Works for mouse + touch
//     return () => {
//       gl.domElement.removeEventListener("pointermove", handleMouseMove);
//       clearTimeout(mouseTimeoutRef.current);
//     };
//   }, [gl]);

//   // Animation loop
//   useFrame(() => {
//     if (!particlesRef.current || positions.length === 0) return;

//     // Raycast mouse to world space (Z=0 plane)
//     raycaster.current.setFromCamera(mouse.current, camera);
//     raycaster.current.ray.intersectPlane(plane.current, mouseWorld.current);

//     const posAttr = particlesRef.current.geometry.attributes.position;
//     const posArray = posAttr.array;

//     const radius = 10;
//     const pushForce = 7;
//     const returnForce = 0.05;
//     const damping = 0.5;

//     for (let i = 0; i < posArray.length; i += 3) {
//       const ox = originalPositions[i];
//       const oy = originalPositions[i + 1];
//       const oz = originalPositions[i + 2];

//       const px = posArray[i];
//       const py = posArray[i + 1];
//       const pz = posArray[i + 2];

//       const dx = px - mouseWorld.current.x;
//       const dy = py - mouseWorld.current.y;
//       const dist = Math.hypot(dx, dy);

//       if (isMouseMoving && dist < radius) {
//         const force = ((radius - dist) / radius) * pushForce;
//         const nx = dist > 0 ? dx / dist : 0;
//         const ny = dist > 0 ? dy / dist : 0;

//         velocities[i] += nx * force;
//         velocities[i + 1] += ny * force;
//         velocities[i + 2] += force * 0.1;
//       } else {
//         velocities[i] += (ox - px) * returnForce;
//         velocities[i + 1] += (oy - py) * returnForce;
//         velocities[i + 2] += (oz - pz) * returnForce * 0.5;
//       }

//       // Apply damping
//       velocities[i] *= damping;
//       velocities[i + 1] *= damping;
//       velocities[i + 2] *= damping;

//       // Update position
//       posArray[i] += velocities[i];
//       posArray[i + 1] += velocities[i + 1];
//       posArray[i + 2] += velocities[i + 2];
//     }

//     posAttr.needsUpdate = true;

//     // Optional: slow rotation
//     // particlesRef.current.rotation.y += 0.001;
//   });

//   return (
//     <points ref={particlesRef}>
//       <bufferGeometry>
//         {positions.length > 0 && (
//           <>
//             <bufferAttribute
//               attach="attributes-position"
//               count={positions.length / 3}
//               array={positions}
//               itemSize={3}
//             />
//             <bufferAttribute
//               attach="attributes-color"
//               count={colors.length / 3}
//               array={colors}
//               itemSize={3}
//             />
//           </>
//         )}
//       </bufferGeometry>
//       <pointsMaterial
//         size={0.35}
//         vertexColors
//         transparent
//         opacity={0.9}
//         sizeAttenuation
//         depthWrite={false}
//       />
//     </points>
//   );
// }

// export default Particles;
// ──────────────────────────────────────────────────────────────
//  TextParticles – random-path fly-in (JSX only)
//  Replace the old TextParticles with this block
// ──────────────────────────────────────────────────────────────
import React, { useRef, useState, useEffect } from "react";
import * as THREE from "three";
import { useFrame, useThree } from "@react-three/fiber";

export function TextParticles({ text, onDone }) {
  const ref = useRef();
  const [positions, setPositions] = useState(new Float32Array());
  const [targets, setTargets] = useState(new Float32Array());
  const [velocities, setVelocities] = useState(new Float32Array());

  useEffect(() => {
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = 9000;
    canvas.height = 250;

    ctx.fillStyle = "#fff";
    ctx.font = "bold 150px Inter, Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(text, canvas.width / 2, canvas.height / 2);

    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    const density = 3;

    const startPos = [];
    const targetPos = [];
    const vel = [];

    for (let y = 0; y < canvas.height; y += density) {
      for (let x = 0; x < canvas.width; x += density) {
        const i = (y * canvas.width + x) * 4;
        if (imgData[i + 3] > 128) {
          const tx = (x - canvas.width / 2) * 0.07;
          const ty = -(y - canvas.height / 2) * 0.07;
          targetPos.push(tx, ty, 0);

          const angle = Math.random() * Math.PI * 2;
          const radius = 40 + Math.random() * 80;
          const sx = Math.cos(angle) * radius + (Math.random() - 0.5) * 20;
          const sy = Math.sin(angle) * radius + (Math.random() - 0.5) * 20;
          const sz = (Math.random() - 0.5) * 30;
          startPos.push(sx, sy, sz);

          vel.push(0, 0, 0);
        }
      }
    }

    setPositions(new Float32Array(startPos));
    setTargets(new Float32Array(targetPos));
    setVelocities(new Float32Array(vel));
  }, [text]);

  useFrame((_, delta) => {
    if (!ref.current || positions.length === 0) return;
    const posAttr = ref.current.geometry.attributes.position;
    const pos = posAttr.array;
    let settled = true;
    const settleThresh = 0.15;

    for (let i = 0; i < pos.length; i += 3) {
      const tx = targets[i],
        ty = targets[i + 1],
        tz = targets[i + 2];
      const px = pos[i],
        py = pos[i + 1],
        pz = pos[i + 2];
      const dx = tx - px,
        dy = ty - py,
        dz = tz - pz;
      const dist = Math.hypot(dx, dy, dz);
      if (dist > settleThresh) settled = false;

      const attract = 0.07;
      velocities[i] += dx * attract;
      velocities[i + 1] += dy * attract;
      velocities[i + 2] += dz * attract * 0.5;

      const wiggle = 0.4;
      velocities[i] += (Math.random() - 0.5) * wiggle;
      velocities[i + 1] += (Math.random() - 0.5) * wiggle;
      velocities[i + 2] += (Math.random() - 0.5) * wiggle * 0.2;

      const damp = 0.36;
      velocities[i] *= damp;
      velocities[i + 1] *= damp;
      velocities[i + 2] *= damp;

      pos[i] += velocities[i];
      pos[i + 1] += velocities[i + 1];
      pos[i + 2] += velocities[i + 2];
    }

    posAttr.needsUpdate = true;

    if (settled && onDone) {
      const timer = setTimeout(onDone, 600);
      return () => clearTimeout(timer);
    }
  });

  return (
    <points ref={ref} onPointerDown={(e) => e.stopPropagation()}>
      <bufferGeometry>
        {positions.length > 0 && (
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        )}
      </bufferGeometry>
      <pointsMaterial size={0.7} color="#ffffff" transparent opacity={1} />
    </points>
  );
}
// === IMAGE PARTICLES (unchanged, just enabled) ===
// ──────────────────────────────────────────────────────────────
//  ImageParticles – return with a little random jitter
//  Replace the whole ImageParticles function with this one
// ──────────────────────────────────────────────────────────────
function ImageParticles({ imageSrc, enabled }) {
  const ref = useRef();
  const { camera, gl } = useThree();

  const [positions, setPositions] = useState(new Float32Array());
  const [original, setOriginal] = useState(new Float32Array());
  const [colors, setColors] = useState(new Float32Array());
  const [velocities, setVelocities] = useState(new Float32Array());
  const [mouseMoving, setMouseMoving] = useState(false);

  const mouse = useRef(new THREE.Vector2());
  const raycaster = useRef(new THREE.Raycaster());
  const plane = useRef(new THREE.Plane(new THREE.Vector3(0, 0, 1), 0));
  const mouseWorld = useRef(new THREE.Vector3());
  const timeoutRef = useRef();

  /* ---------- 1. Load image → particles ---------- */
  useEffect(() => {
    if (!imageSrc) return;
    const img = new Image();
    img.crossOrigin = "Anonymous";
    img.src = imageSrc;
    img.onload = () => {
      const canvas = document.createElement("canvas");
      const ctx = canvas.getContext("2d");
      canvas.width = img.width;
      canvas.height = img.height;
      ctx.drawImage(img, 0, 0);

      const data = ctx.getImageData(0, 0, img.width, img.height).data;
      const pos = [],
        col = [],
        vel = [];
      const density = 2;

      for (let y = 0; y < img.height; y += density) {
        for (let x = 0; x < img.width; x += density) {
          const i = (y * img.width + x) * 4;
          if (data[i + 3] / 255 > 0.1) {
            const px = (x - img.width / 2) * 0.1;
            const py = -(y - img.height / 2) * 0.1;
            pos.push(px, py, 0);
            col.push(data[i] / 255, data[i + 1] / 255, data[i + 2] / 255);
            vel.push(0, 0, 0);
          }
        }
      }

      const p = new Float32Array(pos);
      setPositions(p);
      setOriginal(p.slice()); // exact home positions
      setColors(new Float32Array(col));
      setVelocities(new Float32Array(vel));
    };
  }, [imageSrc]);

  /* ---------- 2. Mouse tracking ---------- */
  useEffect(() => {
    if (!enabled) return;
    const onMove = (e) => {
      const r = gl.domElement.getBoundingClientRect();
      mouse.current.x = ((e.clientX - r.left) / r.width) * 2 - 1;
      mouse.current.y = -((e.clientY - r.top) / r.height) * 2 + 1;
      setMouseMoving(true);
      clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setMouseMoving(false), 150);
    };
    gl.domElement.addEventListener("pointermove", onMove);
    return () => {
      gl.domElement.removeEventListener("pointermove", onMove);
      clearTimeout(timeoutRef.current);
    };
  }, [gl, enabled]);

  /* ---------- 3. Animation loop ---------- */
  useFrame(() => {
    if (!ref.current || !enabled || positions.length === 0) return;

    raycaster.current.setFromCamera(mouse.current, camera);
    raycaster.current.ray.intersectPlane(plane.current, mouseWorld.current);

    const posAttr = ref.current.geometry.attributes.position;
    const pos = posAttr.array;

    const radius = 10,
      push = 7,
      ret = 0.05,
      damp = 0.5,
      jitter = 0.08; // <-- NEW: how far we can stray from home

    for (let i = 0; i < pos.length; i += 3) {
      const ox = original[i];
      const oy = original[i + 1];
      const oz = original[i + 2];

      const px = pos[i];
      const py = pos[i + 1];
      const pz = pos[i + 2];

      const dx = px - mouseWorld.current.x;
      const dy = py - mouseWorld.current.y;
      const dist = Math.hypot(dx, dy);

      /* ----- push away from cursor ----- */
      if (mouseMoving && dist < radius) {
        const force = ((radius - dist) / radius) * push;
        const nx = dist > 0 ? dx / dist : 0;
        const ny = dist > 0 ? dy / dist : 0;
        velocities[i] += nx * force;
        velocities[i + 1] += ny * force;
        velocities[i + 2] += force * 0.1;
      } else {
        /* ----- snap back with jitter ----- */
        // target a *random* point inside a tiny circle around the original
        const randX = (Math.random() - 0.5) * jitter;
        const randY = (Math.random() - 0.5) * jitter;
        const randZ = (Math.random() - 0.5) * jitter * 0.2;

        const tx = ox + randX;
        const ty = oy + randY;
        const tz = oz + randZ;

        velocities[i] += (tx - px) * ret;
        velocities[i + 1] += (ty - py) * ret;
        velocities[i + 2] += (tz - pz) * ret * 0.5;
      }

      /* ----- damping ----- */
      velocities[i] *= damp;
      velocities[i + 1] *= damp;
      velocities[i + 2] *= damp;

      /* ----- apply velocity ----- */
      pos[i] += velocities[i];
      pos[i + 1] += velocities[i + 1];
      pos[i + 2] += velocities[i + 2];
    }

    posAttr.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        {positions.length > 0 && (
          <>
            <bufferAttribute
              attach="attributes-position"
              count={positions.length / 3}
              array={positions}
              itemSize={3}
            />
            <bufferAttribute
              attach="attributes-color"
              count={colors.length / 3}
              array={colors}
              itemSize={3}
            />
          </>
        )}
      </bufferGeometry>
      <pointsMaterial
        size={0.35}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
      />
    </points>
  );
}

// Export both
export default function Particles({ imageSrc, enabled }) {
  return <ImageParticles imageSrc={imageSrc} enabled={enabled} />;
}
// export { TextParticles };
