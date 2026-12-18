"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { REVEAL_ZONES, type RevealZoneId } from "@/components/home/precision-reveal-zones";
import { cn } from "@/lib/utils";

interface PrecisionReveal3DProps {
  activeId: RevealZoneId;
  insideView: boolean;
  resetCounter: number;
  isVisible: boolean;
  onSelectZone: (zoneId: RevealZoneId) => void;
  onWebGLError: () => void;
  onSwitchToStatic?: () => void;
}

const DEFAULT_THETA = 0.48;
const DEFAULT_PHI = 0.56;

export function PrecisionReveal3D({
  activeId,
  insideView,
  resetCounter,
  isVisible,
  onSelectZone,
  onWebGLError,
  onSwitchToStatic,
}: PrecisionReveal3DProps) {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [hoveredZone, setHoveredZone] = useState<RevealZoneId | null>(null);

  // Latest props in refs for demand-driven RAF without recreating WebGL context
  const activeIdRef = useRef<RevealZoneId>(activeId);
  const hoveredIdRef = useRef<RevealZoneId | null>(null);
  const insideViewRef = useRef<boolean>(insideView);
  const isVisibleRef = useRef<boolean>(isVisible);
  const onSelectZoneRef = useRef(onSelectZone);
  const onWebGLErrorRef = useRef(onWebGLError);

  const scheduleRenderRef = useRef<(() => void) | null>(null);
  const resetCameraRef = useRef<(() => void) | null>(null);

  useEffect(() => {
    activeIdRef.current = activeId;
    hoveredIdRef.current = hoveredZone;
    insideViewRef.current = insideView;
    isVisibleRef.current = isVisible;
    onSelectZoneRef.current = onSelectZone;
    onWebGLErrorRef.current = onWebGLError;
    scheduleRenderRef.current?.();
  }, [activeId, hoveredZone, insideView, isVisible, onSelectZone, onWebGLError]);

  useEffect(() => {
    if (resetCounter > 0) {
      resetCameraRef.current?.();
    }
  }, [resetCounter]);

  useEffect(() => {
    const container = stageRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer | null = null;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      onWebGLErrorRef.current();
      return;
    }

    const canvas = renderer.domElement;
    canvas.setAttribute("data-testid", "precision-reveal-canvas");
    canvas.setAttribute(
      "aria-label",
      "Interactive 3D laptop model—drag to orbit or click hardware zones to inspect",
    );
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.touchAction = "pan-y";

    const isMobileWidth = window.innerWidth < 768;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobileWidth ? 1.35 : 1.75));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(canvas);

    // Scene & Camera setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(36, 1.4, 0.1, 40);

    // Three-point Studio Lighting balanced for machined aluminum & dark PCB clarity
    const ambient = new THREE.AmbientLight(0xd8e6ff, 0.72);
    scene.add(ambient);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(4.5, 6.2, 4.2);
    scene.add(keyLight);

    const rimCyan = new THREE.DirectionalLight(0x35bdeb, 1.45);
    rimCyan.position.set(-4.8, 3.0, -3.6);
    scene.add(rimCyan);

    const fillWarm = new THREE.PointLight(0xd6ad63, 1.2, 12);
    fillWarm.position.set(2.4, 1.8, 2.6);
    scene.add(fillWarm);

    // Shared tracked disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    const trackGeo = <T extends THREE.BufferGeometry>(g: T): T => {
      geometries.push(g);
      return g;
    };
    const trackMat = <T extends THREE.Material>(m: T): T => {
      materials.push(m);
      return m;
    };

    const chassisMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x3b4860,
        metalness: 0.78,
        roughness: 0.34,
      }),
    );
    const darkAnodizedMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x162238,
        metalness: 0.65,
        roughness: 0.42,
      }),
    );
    const keycapMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0x0f172a,
        metalness: 0.25,
        roughness: 0.65,
      }),
    );
    const copperMat = trackMat(
      new THREE.MeshStandardMaterial({
        color: 0xd97736,
        metalness: 0.88,
        roughness: 0.24,
      }),
    );

    const makeZoneMat = (hex: number, metalness = 0.55, roughness = 0.38) =>
      trackMat(
        new THREE.MeshStandardMaterial({
          color: hex,
          metalness,
          roughness,
          emissive: new THREE.Color(0x000000),
          emissiveIntensity: 0,
        }),
      );

    const zoneMaterials: Record<RevealZoneId, THREE.MeshStandardMaterial[]> = {
      "screen-hinges": [],
      keyboard: [],
      cooling: [],
      motherboard: [],
      "battery-storage": [],
    };

    const laptopRoot = new THREE.Group();
    scene.add(laptopRoot);

    const tagZone = (obj: THREE.Object3D, zoneId: RevealZoneId) => {
      obj.traverse((child) => {
        child.userData.zoneId = zoneId;
      });
    };

    // 0. Machined Base Lower Tray (always grounded at y = 0)
    const lowerBase = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(3.2, 0.08, 2.15)),
      chassisMat,
    );
    lowerBase.position.set(0, -0.04, 0);
    laptopRoot.add(lowerBase);

    // Precision side I/O port recesses
    const portStripMat = darkAnodizedMat;
    const leftPorts = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.03, 0.04, 0.9)),
      portStripMat,
    );
    leftPorts.position.set(-1.605, -0.02, -0.35);
    laptopRoot.add(leftPorts);

    // 1. Zone 04: Motherboard (Cobalt PCB + Silicon Dies + Gold VRM Inductors)
    const motherboardGroup = new THREE.Group();
    const pcbMat = makeZoneMat(0x0d4a8f, 0.35, 0.45);
    const dieMat = makeZoneMat(0x1e293b, 0.85, 0.18);
    const goldMat = makeZoneMat(0xd6ad63, 0.9, 0.25);
    zoneMaterials.motherboard.push(pcbMat, dieMat, goldMat);

    const mainPcb = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.6, 0.045, 0.92)), pcbMat);
    mainPcb.position.set(0, 0.022, -0.45);
    motherboardGroup.add(mainPcb);

    const cpuDie = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.42, 0.04, 0.36)), dieMat);
    cpuDie.position.set(0.05, 0.055, -0.42);
    motherboardGroup.add(cpuDie);

    const gpuDie = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.36, 0.04, 0.32)), dieMat);
    gpuDie.position.set(-0.52, 0.055, -0.44);
    motherboardGroup.add(gpuDie);

    // VRM choke row
    for (let i = 0; i < 5; i++) {
      const choke = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.08, 0.035, 0.08)), goldMat);
      choke.position.set(-0.2 + i * 0.11, 0.052, -0.78);
      motherboardGroup.add(choke);
    }

    tagZone(motherboardGroup, "motherboard");
    laptopRoot.add(motherboardGroup);

    // 2. Zone 03: Cooling Fan & Dual Copper Heatpipes
    const coolingGroup = new THREE.Group();
    const fanCasingMat = makeZoneMat(0x1b2840, 0.65, 0.35);
    const bladeMat = makeZoneMat(0x35bdeb, 0.5, 0.32);
    const pipeHighlightMat = copperMat.clone();
    materials.push(pipeHighlightMat);
    zoneMaterials.cooling.push(fanCasingMat, bladeMat, pipeHighlightMat);

    const buildFan = (cx: number) => {
      const housing = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.33, 0.33, 0.075, 28)),
        fanCasingMat,
      );
      housing.position.set(cx, 0.068, -0.62);
      coolingGroup.add(housing);

      const hub = new THREE.Mesh(
        trackGeo(new THREE.CylinderGeometry(0.11, 0.11, 0.085, 20)),
        bladeMat,
      );
      hub.position.set(cx, 0.07, -0.62);
      coolingGroup.add(hub);

      for (let b = 0; b < 8; b++) {
        const blade = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.24, 0.04, 0.025)), bladeMat);
        blade.position.set(cx, 0.072, -0.62);
        blade.rotation.y = (b * Math.PI) / 4;
        coolingGroup.add(blade);
      }
    };
    buildFan(-1.05);
    buildFan(1.05);

    const heatpipeA = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(2.0, 0.032, 0.08)),
      pipeHighlightMat,
    );
    heatpipeA.position.set(0, 0.095, -0.44);
    coolingGroup.add(heatpipeA);

    const heatpipeB = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(1.78, 0.028, 0.06)),
      pipeHighlightMat,
    );
    heatpipeB.position.set(0, 0.092, -0.66);
    coolingGroup.add(heatpipeB);

    tagZone(coolingGroup, "cooling");
    laptopRoot.add(coolingGroup);

    // 3. Zone 05: Battery Pack, RAM & NVMe Storage
    const batteryGroup = new THREE.Group();
    const cellMat = makeZoneMat(0x232f46, 0.35, 0.55);
    const ssdMat = makeZoneMat(0x0f8a5f, 0.45, 0.4);
    const ramMat = makeZoneMat(0x1d6fd1, 0.5, 0.35);
    zoneMaterials["battery-storage"].push(cellMat, ssdMat, ramMat);

    for (let c = 0; c < 3; c++) {
      const cell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.86, 0.06, 0.72)), cellMat);
      cell.position.set(-0.92 + c * 0.92, 0.032, 0.52);
      batteryGroup.add(cell);
    }

    // Two DDR SO-DIMM modules
    for (let r = 0; r < 2; r++) {
      const ram = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.56, 0.025, 0.16)), ramMat);
      ram.position.set(0.65, 0.062, -0.14 - r * 0.19);
      batteryGroup.add(ram);
    }

    // M.2 NVMe SSD
    const nvme = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(0.64, 0.025, 0.18)), ssdMat);
    nvme.position.set(-0.72, 0.058, 0.04);
    batteryGroup.add(nvme);

    tagZone(batteryGroup, "battery-storage");
    laptopRoot.add(batteryGroup);

    // 4. Zone 02: Keyboard & Trackpad Top Deck
    const keyboardGroup = new THREE.Group();
    const deckMat = makeZoneMat(0x2d3a50, 0.76, 0.32);
    const trackpadMat = makeZoneMat(0x1a2538, 0.55, 0.25);
    zoneMaterials.keyboard.push(deckMat, trackpadMat);

    const palmDeck = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.16, 0.04, 2.11)), deckMat);
    palmDeck.position.set(0, 0, 0);
    keyboardGroup.add(palmDeck);

    const keyWell = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(2.74, 0.02, 0.88)), keycapMat);
    keyWell.position.set(0, 0.024, -0.35);
    keyboardGroup.add(keyWell);

    // Simplified clean instanced-style rows of keycaps
    const keyRowGeo = trackGeo(new THREE.BoxGeometry(2.62, 0.018, 0.11));
    for (let row = 0; row < 5; row++) {
      const keyRow = new THREE.Mesh(keyRowGeo, darkAnodizedMat);
      keyRow.position.set(0, 0.036, -0.68 + row * 0.16);
      keyboardGroup.add(keyRow);
    }

    const trackpad = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(1.06, 0.016, 0.66)), trackpadMat);
    trackpad.position.set(0, 0.024, 0.56);
    keyboardGroup.add(trackpad);

    tagZone(keyboardGroup, "keyboard");
    laptopRoot.add(keyboardGroup);

    // 5. Zone 01: Hinged Display & Twin Torque Barrels
    const screenPivot = new THREE.Group();
    screenPivot.position.set(0, 0.04, -1.03);
    const lidShellMat = makeZoneMat(0x3f4e68, 0.8, 0.3);
    const displayPanelMat = makeZoneMat(0x0b1528, 0.2, 0.15);
    const hingeMat = makeZoneMat(0x8896ab, 0.88, 0.22);
    zoneMaterials["screen-hinges"].push(lidShellMat, displayPanelMat, hingeMat);

    // Left & Right Hinge Barrels
    const hingeGeo = trackGeo(new THREE.CylinderGeometry(0.042, 0.042, 0.32, 16));
    hingeGeo.rotateZ(Math.PI / 2);
    [-0.96, 0.96].forEach((hx) => {
      const hinge = new THREE.Mesh(hingeGeo, hingeMat);
      hinge.position.set(hx, 0, 0);
      screenPivot.add(hinge);
    });

    const lidPanel = new THREE.Mesh(trackGeo(new THREE.BoxGeometry(3.16, 0.055, 2.08)), lidShellMat);
    lidPanel.position.set(0, 0.025, 1.04);
    screenPivot.add(lidPanel);

    // Display Glass (inner underside visible when lid swings open)
    const screenGlass = new THREE.Mesh(
      trackGeo(new THREE.PlaneGeometry(2.94, 1.84)),
      displayPanelMat,
    );
    screenGlass.rotation.x = Math.PI / 2;
    screenGlass.position.set(0, -0.005, 1.04);
    screenPivot.add(screenGlass);

    // Outer subtle BLS Cobalt-Gold accent bar on aluminum lid
    const lidAccent = new THREE.Mesh(
      trackGeo(new THREE.BoxGeometry(0.46, 0.01, 0.08)),
      goldMat,
    );
    lidAccent.position.set(0, 0.056, 1.04);
    screenPivot.add(lidAccent);

    tagZone(screenPivot, "screen-hinges");
    laptopRoot.add(screenPivot);

    // Animation & Orbit state
    let theta = DEFAULT_THETA;
    let targetTheta = DEFAULT_THETA;
    let phi = DEFAULT_PHI;
    let targetPhi = DEFAULT_PHI;
    let lidAngle = insideViewRef.current ? -Math.PI * 0.62 : 0.02;
    let deckLift = insideViewRef.current ? 0.56 : 0.02;
    let coolingLift = insideViewRef.current ? 0.14 : 0;
    let batteryLift = insideViewRef.current ? 0.07 : 0;

    let rafId: number | null = null;
    let disposed = false;

    const raycaster = new THREE.Raycaster();
    const pointerNdc = new THREE.Vector2();

    const updateZoneHighlights = () => {
      const selected = activeIdRef.current;
      const hovered = hoveredIdRef.current;
      (Object.keys(zoneMaterials) as RevealZoneId[]).forEach((zId) => {
        const intensity = zId === selected ? 0.42 : zId === hovered ? 0.2 : 0;
        const colorHex = zId === selected ? 0x22b8f0 : 0x35bdeb;
        for (const mat of zoneMaterials[zId]) {
          mat.emissive.setHex(intensity > 0 ? colorHex : 0x000000);
          mat.emissiveIntensity = intensity;
        }
      });
    };

    const syncCamera = () => {
      const radius = 5.4;
      const cosPhi = Math.cos(phi);
      camera.position.set(
        radius * Math.sin(theta) * cosPhi,
        radius * Math.sin(phi) + 0.18,
        radius * Math.cos(theta) * cosPhi,
      );
      camera.lookAt(0, insideViewRef.current ? 0.34 : 0.05, 0);
    };

    const renderOnce = () => {
      if (disposed || !renderer) return;
      updateZoneHighlights();
      syncCamera();
      renderer.render(scene, camera);
    };

    const tick = () => {
      rafId = null;
      if (disposed || !isVisibleRef.current || document.visibilityState === "hidden") return;

      const wantInside = insideViewRef.current;
      const targetLid = wantInside ? -Math.PI * 0.62 : 0.02;
      const targetDeck = wantInside ? 0.56 : 0.02;
      const targetCooling = wantInside ? 0.14 : 0;
      const targetBattery = wantInside ? 0.07 : 0;

      theta += (targetTheta - theta) * 0.16;
      phi += (targetPhi - phi) * 0.16;
      lidAngle += (targetLid - lidAngle) * 0.12;
      deckLift += (targetDeck - deckLift) * 0.12;
      coolingLift += (targetCooling - coolingLift) * 0.12;
      batteryLift += (targetBattery - batteryLift) * 0.12;

      keyboardGroup.position.y = deckLift;
      screenPivot.position.y = 0.04 + deckLift * 1.05;
      screenPivot.rotation.x = lidAngle;
      coolingGroup.position.y = coolingLift;
      batteryGroup.position.y = batteryLift;
      motherboardGroup.position.y = wantInside ? 0.03 : 0;

      renderOnce();

      const stillMoving =
        Math.abs(targetTheta - theta) > 0.001 ||
        Math.abs(targetPhi - phi) > 0.001 ||
        Math.abs(targetLid - lidAngle) > 0.001 ||
        Math.abs(targetDeck - deckLift) > 0.001 ||
        Math.abs(targetCooling - coolingLift) > 0.001;

      if (stillMoving) {
        rafId = window.requestAnimationFrame(tick);
      }
    };

    const scheduleRender = () => {
      if (disposed || rafId !== null) return;
      rafId = window.requestAnimationFrame(tick);
    };

    scheduleRenderRef.current = scheduleRender;
    resetCameraRef.current = () => {
      targetTheta = DEFAULT_THETA;
      targetPhi = DEFAULT_PHI;
      scheduleRender();
    };

    // ResizeObserver keeps canvas aspect sharp cleanly
    const handleResize = () => {
      if (!renderer || !container) return;
      const width = Math.max(container.clientWidth, 260);
      const height = Math.max(container.clientHeight, 260);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderOnce();
    };

    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);
    handleResize();
    scheduleRender();

    // Pointer Drag Orbit + Click Raycasting (zero wheel interference!)
    let dragging = false;
    let startX = 0;
    let startY = 0;
    let movedDist = 0;

    const getHitZone = (clientX: number, clientY: number): RevealZoneId | null => {
      const rect = canvas.getBoundingClientRect();
      if (!rect.width || !rect.height) return null;
      pointerNdc.x = ((clientX - rect.left) / rect.width) * 2 - 1;
      pointerNdc.y = -((clientY - rect.top) / rect.height) * 2 + 1;
      raycaster.setFromCamera(pointerNdc, camera);
      const hits = raycaster.intersectObjects(laptopRoot.children, true);
      for (const hit of hits) {
        const zId = hit.object.userData.zoneId as RevealZoneId | undefined;
        if (zId) return zId;
      }
      return null;
    };

    const onPointerDown = (e: PointerEvent) => {
      dragging = true;
      startX = e.clientX;
      startY = e.clientY;
      movedDist = 0;
      canvas.setPointerCapture(e.pointerId);
    };

    const onPointerMove = (e: PointerEvent) => {
      if (dragging) {
        const dx = e.clientX - startX;
        const dy = e.clientY - startY;
        movedDist += Math.hypot(dx, dy);
        startX = e.clientX;
        startY = e.clientY;
        targetTheta = THREE.MathUtils.clamp(targetTheta - dx * 0.0085, -0.95, 0.95);
        targetPhi = THREE.MathUtils.clamp(targetPhi + dy * 0.007, 0.25, 1.15);
        scheduleRender();
      } else {
        const hit = getHitZone(e.clientX, e.clientY);
        canvas.style.cursor = hit ? "pointer" : "grab";
        if (hit !== hoveredIdRef.current) {
          setHoveredZone(hit);
        }
      }
    };

    const onPointerUp = (e: PointerEvent) => {
      if (!dragging) return;
      dragging = false;
      try {
        canvas.releasePointerCapture(e.pointerId);
      } catch {
        // Ignore if already released
      }
      if (movedDist < 6) {
        const hit = getHitZone(e.clientX, e.clientY);
        if (hit) {
          onSelectZoneRef.current(hit);
        }
      }
    };

    const onContextLost = (e: Event) => {
      e.preventDefault();
      onWebGLErrorRef.current();
    };

    const onVisChange = () => {
      if (document.visibilityState === "visible") scheduleRender();
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("webglcontextlost", onContextLost);
    document.addEventListener("visibilitychange", onVisChange);

    return () => {
      disposed = true;
      if (rafId !== null) window.cancelAnimationFrame(rafId);
      resizeObserver.disconnect();
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("webglcontextlost", onContextLost);
      document.removeEventListener("visibilitychange", onVisChange);

      for (const geo of geometries) geo.dispose();
      for (const mat of materials) mat.dispose();
      renderer?.dispose();
      if (canvas.parentElement === container) {
        container.removeChild(canvas);
      }
    };
  }, []);

  return (
    <div
      data-testid="precision-reveal-3d-stage"
      className="flex flex-col justify-between rounded-2xl border border-hairline bg-[#101827] p-5 text-[#F5F7FA] shadow-[var(--shadow-elevated)] sm:p-6 lg:col-span-7"
    >
      <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#B8C5D8]">
        <span className="font-mono text-[#35BDEB]">
          3D PRECISION BENCH · {insideView ? "EXPLODED LAYERS" : "CLOSED SHELL"}
        </span>
        <div className="flex items-center gap-3">
          <span>Drag to rotate · Click layer</span>
          {onSwitchToStatic && (
            <button
              type="button"
              onClick={onSwitchToStatic}
              data-testid="reveal-switch-static"
              className="rounded border border-[#5F6E87]/50 px-2 py-0.5 text-[11px] font-medium text-[#B8C5D8] hover:border-[#35BDEB] hover:text-[#F5F7FA] cursor-pointer"
            >
              Static View
            </button>
          )}
        </div>
      </div>

      {/* WebGL Canvas Container */}
      <div
        ref={stageRef}
        className="relative my-3 h-[280px] w-full overflow-hidden rounded-xl border border-[#1E293B] bg-[radial-gradient(circle_at_50%_40%,#17253f_0%,#0B111E_78%)] sm:h-[330px]"
      />

      {/* Accessible Interactive Layer Strip (mirrors 3D raycast hits for keyboard/click certainty) */}
      <div
        role="group"
        aria-label="Quick select 3D laptop hardware zone"
        className="grid grid-cols-2 gap-1.5 sm:grid-cols-5"
      >
        {REVEAL_ZONES.map((zone) => {
          const selected = activeId === zone.id;
          return (
            <button
              key={zone.id}
              type="button"
              onClick={() => onSelectZone(zone.id)}
              data-testid={`reveal-hotspot-${zone.id}`}
              className={cn(
                "flex min-h-[44px] items-center justify-center rounded-lg border px-2 py-1.5 text-center text-[11px] font-medium transition-colors cursor-pointer touch-manipulation",
                selected
                  ? "border-[#35BDEB] bg-[#1E2E4A] text-[#F5F7FA]"
                  : "border-[#5F6E87]/40 bg-[#162238]/80 text-[#B8C5D8] hover:border-[#35BDEB]/70",
              )}
            >
              <span className="truncate">
                {zone.num} · {zone.label.split(" ")[0].replace(/,$/, "")}
              </span>
            </button>
          );
        })}
      </div>

      <p className="mt-3 text-xs text-[#B8C5D8]">
        Interactive procedural laptop showcase—internal layout varies by laptop brand and model.
      </p>
    </div>
  );
}
