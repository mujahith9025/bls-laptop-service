import * as THREE from "three";

export interface LaptopMaterialSet {
  anodizedAluminum: THREE.MeshStandardMaterial;
  machinedBevel: THREE.MeshStandardMaterial;
  brushedNickel: THREE.MeshStandardMaterial;
  graphitePort: THREE.MeshStandardMaterial;
  speakerGrille: THREE.MeshStandardMaterial;
  pcbCobalt: THREE.MeshStandardMaterial;
  copperHeatpipe: THREE.MeshStandardMaterial;
  fanShroud: THREE.MeshStandardMaterial;
  batteryPolymer: THREE.MeshStandardMaterial;
  matteKeycap: THREE.MeshStandardMaterial;
  backlightGlow: THREE.MeshStandardMaterial;
  trackpadGlass: THREE.MeshStandardMaterial;
  displayBezel: THREE.MeshStandardMaterial;
  displayGlass: THREE.MeshStandardMaterial;
  displayDiffuser: THREE.MeshStandardMaterial;
  displayScreen: THREE.MeshStandardMaterial;
  siliconDie: THREE.MeshStandardMaterial;
  goldContact: THREE.MeshStandardMaterial;
  highlightCyan: THREE.MeshStandardMaterial;
  highlightGold: THREE.MeshStandardMaterial;
  textures: THREE.Texture[];
  dispose: () => void;
}

function createBrushedMetalBumpTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#808080";
    ctx.fillRect(0, 0, 256, 256);
    for (let y = 0; y < 256; y++) {
      const shade = 116 + ((y * 37) % 24);
      ctx.fillStyle = `rgb(${shade}, ${shade}, ${shade})`;
      ctx.fillRect(0, y, 256, 1);
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  return tex;
}

function createSpeakerGrilleTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#141923";
    ctx.fillRect(0, 0, 128, 256);
    ctx.fillStyle = "#04060A";
    for (let x = 14; x < 116; x += 14) {
      for (let y = 12; y < 244; y += 12) {
        ctx.beginPath();
        ctx.arc(x, y, 3.1, 0, Math.PI * 2);
        ctx.fill();
      }
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function createPcbTextures(): { colorMap: THREE.CanvasTexture; bumpMap: THREE.CanvasTexture } {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d");

  const bumpCanvas = document.createElement("canvas");
  bumpCanvas.width = 512;
  bumpCanvas.height = 512;
  const bCtx = bumpCanvas.getContext("2d");

  if (ctx && bCtx) {
    ctx.fillStyle = "#0B274C";
    ctx.fillRect(0, 0, 512, 512);
    bCtx.fillStyle = "#707070";
    bCtx.fillRect(0, 0, 512, 512);

    // Fine multi-lane routing traces
    ctx.strokeStyle = "rgba(34, 184, 240, 0.25)";
    ctx.lineWidth = 1.6;
    bCtx.strokeStyle = "#C8C8C8";
    bCtx.lineWidth = 2;

    for (let i = 20; i < 492; i += 18) {
      const drawTrace = (targetCtx: CanvasRenderingContext2D) => {
        targetCtx.beginPath();
        targetCtx.moveTo(20, i);
        targetCtx.lineTo(148, i);
        targetCtx.lineTo(182, i + 16);
        targetCtx.lineTo(352, i + 16);
        targetCtx.lineTo(388, i);
        targetCtx.lineTo(492, i);
        targetCtx.stroke();
      };
      drawTrace(ctx);
      drawTrace(bCtx);
    }

    // Gold micro-vias
    ctx.fillStyle = "rgba(242, 201, 36, 0.42)";
    bCtx.fillStyle = "#E0E0E0";
    for (let x = 36; x < 480; x += 36) {
      for (let y = 36; y < 480; y += 36) {
        ctx.beginPath();
        ctx.arc(x, y, 2.0, 0, Math.PI * 2);
        ctx.fill();
        bCtx.beginPath();
        bCtx.arc(x, y, 2.2, 0, Math.PI * 2);
        bCtx.fill();
      }
    }

    ctx.fillStyle = "rgba(244, 246, 250, 0.45)";
    ctx.font = "bold 12px monospace";
    ctx.fillText("BLS // ILLUSTRATIVE LOGIC ARCHITECTURE", 28, 38);
  }

  const colorMap = new THREE.CanvasTexture(canvas);
  colorMap.colorSpace = THREE.SRGBColorSpace;
  colorMap.anisotropy = 4;

  const bumpMap = new THREE.CanvasTexture(bumpCanvas);
  bumpMap.anisotropy = 4;

  return { colorMap, bumpMap };
}

function createDisplayScreenTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 320;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    const grad = ctx.createLinearGradient(0, 0, 512, 320);
    grad.addColorStop(0, "#050810");
    grad.addColorStop(0.5, "#0B1B36");
    grad.addColorStop(1, "#050810");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 320);

    ctx.strokeStyle = "rgba(34, 184, 240, 0.12)";
    ctx.lineWidth = 1;
    for (let x = 0; x <= 512; x += 32) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, 320);
      ctx.stroke();
    }
    for (let y = 0; y <= 320; y += 32) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(512, y);
      ctx.stroke();
    }

    ctx.strokeStyle = "rgba(34, 184, 240, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(36, 32, 440, 256);

    ctx.fillStyle = "#F4F6FA";
    ctx.font = "bold 40px sans-serif";
    ctx.fillText("BLS", 62, 108);

    ctx.fillStyle = "#22B8F0";
    ctx.font = "600 12px monospace";
    ctx.fillText("THE PRECISION BENCH // HARDWARE ARCHITECTURE", 62, 134);

    ctx.strokeStyle = "#F2C924";
    ctx.lineWidth = 2;
    ctx.beginPath();
    for (let x = 62; x <= 448; x += 6) {
      const wave = Math.sin(x * 0.045) * 14 + Math.cos(x * 0.09) * 7;
      const y = 205 + wave;
      if (x === 62) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    const zones = ["LOGIC", "THERMAL", "DISPLAY", "STORAGE"];
    zones.forEach((z, idx) => {
      const bx = 62 + idx * 98;
      ctx.fillStyle = "rgba(13, 74, 143, 0.45)";
      ctx.fillRect(bx, 244, 86, 22);
      ctx.fillStyle = "#9AA8C0";
      ctx.font = "500 10px monospace";
      ctx.fillText(z, bx + 10, 259);
    });
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}

function createBatteryCellTexture(): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 256;
  canvas.height = 128;
  const ctx = canvas.getContext("2d");

  if (ctx) {
    ctx.fillStyle = "#1A2232";
    ctx.fillRect(0, 0, 256, 128);

    ctx.strokeStyle = "rgba(154, 168, 192, 0.18)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, 236, 108);

    ctx.fillStyle = "rgba(242, 201, 36, 0.55)";
    ctx.fillRect(18, 20, 48, 3.5);

    // Neutral hardware cell marking without invented specs
    ctx.fillStyle = "rgba(154, 168, 192, 0.55)";
    ctx.font = "600 10px monospace";
    ctx.fillText("LI-ION CELL MODULE", 18, 44);
    ctx.fillText("HANDLE WITH ESD CARE", 18, 60);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createLaptopMaterials(): LaptopMaterialSet {
  const metalBump = createBrushedMetalBumpTexture();
  const speakerTex = createSpeakerGrilleTexture();
  const { colorMap: pcbTex, bumpMap: pcbBump } = createPcbTextures();
  const screenTex = createDisplayScreenTexture();
  const batteryTex = createBatteryCellTexture();
  const textures = [metalBump, speakerTex, pcbTex, pcbBump, screenTex, batteryTex];

  const anodizedAluminum = new THREE.MeshStandardMaterial({
    color: "#151B26",
    metalness: 0.8,
    roughness: 0.34,
    bumpMap: metalBump,
    bumpScale: 0.0025,
  });

  const machinedBevel = new THREE.MeshStandardMaterial({
    color: "#94A0B2",
    metalness: 0.92,
    roughness: 0.2,
  });

  const brushedNickel = new THREE.MeshStandardMaterial({
    color: "#6C788B",
    metalness: 0.88,
    roughness: 0.28,
    bumpMap: metalBump,
    bumpScale: 0.002,
  });

  const graphitePort = new THREE.MeshStandardMaterial({
    color: "#070A10",
    metalness: 0.28,
    roughness: 0.78,
  });

  const speakerGrille = new THREE.MeshStandardMaterial({
    map: speakerTex,
    metalness: 0.5,
    roughness: 0.6,
  });

  const pcbCobalt = new THREE.MeshStandardMaterial({
    color: "#0F3466",
    map: pcbTex,
    bumpMap: pcbBump,
    bumpScale: 0.004,
    metalness: 0.2,
    roughness: 0.42,
  });

  const copperHeatpipe = new THREE.MeshStandardMaterial({
    color: "#BE6E3D",
    metalness: 0.9,
    roughness: 0.22,
  });

  const fanShroud = new THREE.MeshStandardMaterial({
    color: "#10141D",
    metalness: 0.36,
    roughness: 0.62,
  });

  const batteryPolymer = new THREE.MeshStandardMaterial({
    color: "#1A2232",
    map: batteryTex,
    metalness: 0.08,
    roughness: 0.72,
  });

  const matteKeycap = new THREE.MeshStandardMaterial({
    color: "#171C26",
    metalness: 0.06,
    roughness: 0.82,
  });

  const backlightGlow = new THREE.MeshStandardMaterial({
    color: "#0095D9",
    emissive: "#0095D9",
    emissiveIntensity: 0.22,
    roughness: 0.5,
  });

  const trackpadGlass = new THREE.MeshStandardMaterial({
    color: "#1A2333",
    metalness: 0.28,
    roughness: 0.14,
  });

  const displayBezel = new THREE.MeshStandardMaterial({
    color: "#080B12",
    metalness: 0.12,
    roughness: 0.48,
  });

  const displayGlass = new THREE.MeshStandardMaterial({
    color: "#04070D",
    metalness: 0.16,
    roughness: 0.08,
    transparent: true,
    opacity: 0.2,
  });

  const displayDiffuser = new THREE.MeshStandardMaterial({
    color: "#122645",
    emissive: "#0D4A8F",
    emissiveIntensity: 0.2,
    transparent: true,
    opacity: 0.55,
    roughness: 0.35,
  });

  const displayScreen = new THREE.MeshStandardMaterial({
    map: screenTex,
    emissiveMap: screenTex,
    emissive: "#FFFFFF",
    emissiveIntensity: 0.85,
    roughness: 0.22,
    metalness: 0.05,
  });

  const siliconDie = new THREE.MeshStandardMaterial({
    color: "#3A4760",
    metalness: 0.94,
    roughness: 0.14,
  });

  const goldContact = new THREE.MeshStandardMaterial({
    color: "#F2C924",
    metalness: 0.92,
    roughness: 0.2,
  });

  const highlightCyan = new THREE.MeshStandardMaterial({
    color: "#22B8F0",
    emissive: "#22B8F0",
    emissiveIntensity: 0.68,
    metalness: 0.38,
    roughness: 0.26,
  });

  const highlightGold = new THREE.MeshStandardMaterial({
    color: "#F2C924",
    emissive: "#F2C924",
    emissiveIntensity: 0.58,
    metalness: 0.55,
    roughness: 0.22,
  });

  const allMaterials = [
    anodizedAluminum,
    machinedBevel,
    brushedNickel,
    graphitePort,
    speakerGrille,
    pcbCobalt,
    copperHeatpipe,
    fanShroud,
    batteryPolymer,
    matteKeycap,
    backlightGlow,
    trackpadGlass,
    displayBezel,
    displayGlass,
    displayDiffuser,
    displayScreen,
    siliconDie,
    goldContact,
    highlightCyan,
    highlightGold,
  ];

  return {
    anodizedAluminum,
    machinedBevel,
    brushedNickel,
    graphitePort,
    speakerGrille,
    pcbCobalt,
    copperHeatpipe,
    fanShroud,
    batteryPolymer,
    matteKeycap,
    backlightGlow,
    trackpadGlass,
    displayBezel,
    displayGlass,
    displayDiffuser,
    displayScreen,
    siliconDie,
    goldContact,
    highlightCyan,
    highlightGold,
    textures,
    dispose: () => {
      allMaterials.forEach((m) => m.dispose());
      textures.forEach((t) => t.dispose());
    },
  };
}
