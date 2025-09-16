import React, { useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import Particles from "./Particles";

function App() {
  const [imageSrc, setImageSrc] = useState(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setImageSrc(URL.createObjectURL(file));
    }
  };

  return (
    <div style={{ height: "93vh", width: "99vw" }}>
      <input type="file" accept="image/*" onChange={handleImageUpload} />
      <Canvas camera={{ position: [0, 0, 10], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        {imageSrc && <Particles imageSrc={imageSrc} />}
        <OrbitControls />
      </Canvas>
    </div>
  );
}

export default App;
