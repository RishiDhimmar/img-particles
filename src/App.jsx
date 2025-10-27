// import React, { useState } from "react";
// import { Canvas } from "@react-three/fiber";
// import { OrbitControls } from "@react-three/drei";
// import Particles from "./Particles";

// function App() {
//   const [imageSrc, setImageSrc] = useState(null);

//   const handleImageUpload = (event) => {
//     const file = event.target.files[0];
//     if (file) {
//       setImageSrc(URL.createObjectURL(file));
//     }
//   };

//   return (
//     <div style={{ height: "93vh", width: "99vw" }}>
//       <input type="file" accept="image/*" onChange={handleImageUpload} />
//       <Canvas
//         camera={{ position: [0, 0, 10], fov: 50 }}
//         gl={{ antialias: true }}
//       >
//         <ambientLight intensity={0.5} />
//         <pointLight position={[10, 10, 10]} />
//         {imageSrc && <Particles imageSrc={imageSrc} />}
//         <OrbitControls />
//       </Canvas>
//     </div>
//   );
// }

// export default App;

// App.jsx
import React, { useState, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Particles, { TextParticles } from "./Particles";

const PART_1 = 0;
const PART_2 = 1;
const PART_3 = 2;

export default function App() {
  const [stage, setStage] = useState(null);
  const [imageUrl, setImageUrl] = useState("");
  const fileInputRef = useRef();

  const handleFile = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImageUrl(URL.createObjectURL(file));
    setStage(PART_3);
  };

  const advance = () => {
    if (stage === PART_1) setStage(PART_2);
    else if (stage === PART_2) setStage(PART_3);
  };

  return (
    <div
      style={{
        width: "100vw",
        height: "100vh",
        background: "#000",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        style={{ display: "none" }}
        onChange={handleFile}
      />

      {/* Upload */}
      {!imageUrl && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            color: "#fff",
          }}
        >
          <h1 style={{ fontSize: "3rem", marginBottom: "2rem" }}>
            Upload Image
          </h1>
          <button
            onClick={() => fileInputRef.current.click()}
            style={{
              padding: "1rem 3rem",
              fontSize: "1.4rem",
              background: "#4a9eff",
              border: "none",
              borderRadius: "12px",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Choose File
          </button>
        </div>
      )}

      {/* Canvas */}
      {imageUrl && (
        <Canvas camera={{ position: [0, 0, 250], fov: 50 }}>
          <ambientLight intensity={1} />

          {/* Click-through plane (only for Part 1 & 2) */}
          {stage < PART_3 && (
            <mesh onClick={advance} position={[0, 0, -10]}>
              <planeGeometry args={[200, 200]} />
              <meshBasicMaterial transparent opacity={0} />
            </mesh>
          )}

          {/* Text particles */}
          {stage === PART_1 && (
            <TextParticles
              text="I wasn’t by your side when you needed me most—please forgive my absence. 🙇‍♂️
"
              onDone={advance}
            />
          )}
          {stage === PART_2 && (
            <TextParticles
              text="I wish this scar could heal, and our hearts find a safe space again 💝. just like ... "
              onDone={advance}
            />
          )}

          {/* Image particles */}
          {stage === PART_3 && <Particles imageSrc={imageUrl} enabled={true} />}

          <OrbitControls
            enablePan={false}
            enableRotate={false}
            enableZoom={stage === PART_3}
            minDistance={30}
            maxDistance={200}
          />
        </Canvas>
      )}
    </div>
  );
}
