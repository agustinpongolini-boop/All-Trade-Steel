"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowRight, RotateCcw, AlertTriangle } from "lucide-react";
import type { Color } from "three";

/* ───── Vanilla Three.js 3D Viewer ───── */
function ThreeCanvas({
  ancho,
  largo,
  altura,
  modulos,
}: {
  ancho: number;
  largo: number;
  altura: number;
  modulos: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const stateRef = useRef({ ancho, largo, altura, modulos });
  const cleanupRef = useRef<(() => void) | null>(null);

  stateRef.current = { ancho, largo, altura, modulos };

  const initThree = useCallback(async () => {
    const container = containerRef.current;
    if (!container) return;

    // Clean up previous instance
    if (cleanupRef.current) {
      cleanupRef.current();
      cleanupRef.current = null;
    }

    const THREE = await import("three");

    // Check WebGL support
    const testCanvas = document.createElement("canvas");
    const gl =
      testCanvas.getContext("webgl2") || testCanvas.getContext("webgl");
    if (!gl) throw new Error("WebGL not supported");

    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#16181E");

    const camera = new THREE.PerspectiveCamera(
      50,
      container.clientWidth / container.clientHeight,
      0.1,
      1000
    );
    camera.position.set(4, 3, 6);
    camera.lookAt(0, 0, 0);

    const renderer = new THREE.WebGLRenderer({ antialias: true });
    renderer.setSize(container.clientWidth, container.clientHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.4);
    scene.add(ambient);
    const dirLight1 = new THREE.DirectionalLight(0xffffff, 1);
    dirLight1.position.set(10, 15, 10);
    scene.add(dirLight1);
    const dirLight2 = new THREE.DirectionalLight(0xffffff, 0.3);
    dirLight2.position.set(-5, 8, -5);
    scene.add(dirLight2);

    // Grid
    const grid = new THREE.GridHelper(50, 50, 0x222430, 0x1a1c24);
    grid.position.y = -0.001;
    scene.add(grid);

    // Building group
    const buildingGroup = new THREE.Group();
    buildingGroup.scale.set(0.1, 0.1, 0.1);
    scene.add(buildingGroup);

    const steelColor = new THREE.Color("#8899AA");
    const accentColor = new THREE.Color("#FF6B2B");
    const purlinColor = new THREE.Color("#667788");
    const roofColor = new THREE.Color("#445566");

    function createBoxMesh(
      w: number,
      h: number,
      d: number,
      color: Color
    ) {
      const geo = new THREE.BoxGeometry(w, h, d);
      const mat = new THREE.MeshStandardMaterial({ color });
      return new THREE.Mesh(geo, mat);
    }

    function buildColumn(
      x: number,
      y: number,
      z: number,
      height: number,
      baseDepth: number,
      topDepth: number,
      flangeDepth: number,
      webThickness: number,
      color: Color,
      mirror: boolean
    ) {
      const group = new THREE.Group();
      group.position.set(x, y, z);
      if (mirror) group.rotation.z = Math.PI;

      // Flanges
      const flange = createBoxMesh(flangeDepth, height, topDepth, color);
      flange.position.set(0, height / 2, 0);
      flange.rotation.set(0, Math.PI / 2, Math.PI / 2);
      group.add(flange);

      // Web
      const web = createBoxMesh(
        webThickness,
        height,
        (baseDepth + topDepth) / 2,
        color
      );
      web.position.set(0, height / 2, 0);
      group.add(web);

      // Base plate
      const base = createBoxMesh(flangeDepth * 2, 0.05, baseDepth + 0.1, color);
      base.position.set(0, 0, 0);
      group.add(base);

      return group;
    }

    function buildRafter(
      sx: number,
      sy: number,
      sz: number,
      ex: number,
      ey: number,
      ez: number,
      startDepth: number,
      endDepth: number,
      flangeDepth: number,
      webThickness: number,
      color: Color
    ) {
      const dx = ex - sx;
      const dy = ey - sy;
      const length = Math.sqrt(dx * dx + dy * dy);
      const angle = Math.atan2(dy, dx);
      const midX = (sx + ex) / 2;
      const midY = (sy + ey) / 2;
      const avgDepth = (startDepth + endDepth) / 2;

      const group = new THREE.Group();
      group.position.set(midX, midY, sz);
      group.rotation.z = angle;

      const web = createBoxMesh(length, avgDepth, webThickness, color);
      group.add(web);

      const topFlange = createBoxMesh(
        length,
        flangeDepth / 2,
        flangeDepth,
        color
      );
      topFlange.position.y = avgDepth / 2;
      group.add(topFlange);

      const botFlange = createBoxMesh(
        length,
        flangeDepth / 2,
        flangeDepth,
        color
      );
      botFlange.position.y = -avgDepth / 2;
      group.add(botFlange);

      return group;
    }

    function buildPortalFrame(
      zPos: number,
      width: number,
      height: number,
      color: Color
    ) {
      const group = new THREE.Group();
      group.position.z = zPos;

      const halfW = width / 2;
      const colHeight = height * 0.7;
      const beamRise = height - colHeight;
      const flangeDepth = 0.15;
      const webThickness = 0.04;
      const kneeDepth = 0.6;
      const baseDepth = 0.3;
      const midspanDepth = 0.25;

      group.add(
        buildColumn(
          -halfW, 0, 0, colHeight, baseDepth, kneeDepth,
          flangeDepth, webThickness, color, false
        )
      );
      group.add(
        buildColumn(
          halfW, 0, 0, colHeight, baseDepth, kneeDepth,
          flangeDepth, webThickness, color, true
        )
      );
      group.add(
        buildRafter(
          -halfW, colHeight, 0, 0, colHeight + beamRise, 0,
          kneeDepth, midspanDepth, flangeDepth, webThickness, color
        )
      );
      group.add(
        buildRafter(
          halfW, colHeight, 0, 0, colHeight + beamRise, 0,
          kneeDepth, midspanDepth, flangeDepth, webThickness, color
        )
      );

      return group;
    }

    function rebuildScene() {
      const { ancho, largo, altura, modulos } = stateRef.current;

      // Clear old children
      while (buildingGroup.children.length > 0) {
        const child = buildingGroup.children[0];
        buildingGroup.remove(child);
        child.traverse((obj) => {
          if (obj instanceof THREE.Mesh) {
            obj.geometry.dispose();
            if (Array.isArray(obj.material)) {
              obj.material.forEach((m) => m.dispose());
            } else {
              obj.material.dispose();
            }
          }
        });
      }

      const spacing = largo / modulos;
      const innerGroup = new THREE.Group();
      innerGroup.position.z = -largo / 2;

      // Portal frames
      for (let i = 0; i <= modulos; i++) {
        const color = i === 0 || i === modulos ? accentColor : steelColor;
        innerGroup.add(buildPortalFrame(i * spacing, ancho, altura, color));
      }

      // Purlins
      const halfW = ancho / 2;
      const colH = altura * 0.7;
      const rise = altura - colH;
      const purlinCount = 5;
      for (let side = 0; side < 2; side++) {
        for (let p = 0; p <= purlinCount; p++) {
          const t = p / purlinCount;
          const x = side === 0 ? -halfW * (1 - t) : halfW * (1 - t);
          const y = colH + rise * t;
          const purlin = createBoxMesh(0.04, 0.12, largo, purlinColor);
          purlin.position.set(x, y, largo / 2);
          innerGroup.add(purlin);
        }
      }

      // Roof panels
      const roofLen = Math.sqrt(halfW * halfW + rise * rise);
      const roofAngle = Math.atan2(rise, halfW);
      const roofMat = new THREE.MeshStandardMaterial({
        color: roofColor,
        transparent: true,
        opacity: 0.3,
        side: THREE.DoubleSide,
      });

      const leftRoof = new THREE.Mesh(
        new THREE.PlaneGeometry(roofLen, largo),
        roofMat
      );
      leftRoof.position.set(-halfW / 2, colH + rise / 2, largo / 2);
      leftRoof.rotation.z = roofAngle;
      innerGroup.add(leftRoof);

      const rightRoof = new THREE.Mesh(
        new THREE.PlaneGeometry(roofLen, largo),
        roofMat.clone()
      );
      rightRoof.position.set(halfW / 2, colH + rise / 2, largo / 2);
      rightRoof.rotation.z = -roofAngle;
      innerGroup.add(rightRoof);

      // Ground plane
      const groundMat = new THREE.MeshStandardMaterial({ color: 0x0d0e12 });
      const ground = new THREE.Mesh(
        new THREE.PlaneGeometry(ancho + 10, largo + 10),
        groundMat
      );
      ground.rotation.x = -Math.PI / 2;
      ground.position.set(0, -0.01, largo / 2);
      innerGroup.add(ground);

      buildingGroup.add(innerGroup);
    }

    rebuildScene();

    // Orbit controls (manual)
    let isDragging = false;
    let prevX = 0;
    let prevY = 0;
    const spherical = { theta: Math.atan2(camera.position.x, camera.position.z), phi: Math.acos(camera.position.y / camera.position.length()), radius: camera.position.length() };

    function updateCamera() {
      camera.position.x = spherical.radius * Math.sin(spherical.phi) * Math.sin(spherical.theta);
      camera.position.y = spherical.radius * Math.cos(spherical.phi);
      camera.position.z = spherical.radius * Math.sin(spherical.phi) * Math.cos(spherical.theta);
      camera.lookAt(0, 0, 0);
    }

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevX = e.clientX;
      prevY = e.clientY;
    };
    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevX;
      const dy = e.clientY - prevY;
      spherical.theta -= dx * 0.005;
      spherical.phi = Math.max(0.2, Math.min(Math.PI / 2 - 0.1, spherical.phi + dy * 0.005));
      prevX = e.clientX;
      prevY = e.clientY;
      updateCamera();
    };
    const onPointerUp = () => { isDragging = false; };
    const onWheel = (e: WheelEvent) => {
      e.preventDefault();
      spherical.radius = Math.max(2, Math.min(15, spherical.radius + e.deltaY * 0.005));
      updateCamera();
    };

    const canvas = renderer.domElement;
    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("pointerleave", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: false });

    // Touch support
    let lastTouchDist = 0;
    const onTouchStart = (e: TouchEvent) => {
      if (e.touches.length === 1) {
        isDragging = true;
        prevX = e.touches[0].clientX;
        prevY = e.touches[0].clientY;
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        lastTouchDist = Math.sqrt(dx * dx + dy * dy);
      }
    };
    const onTouchMove = (e: TouchEvent) => {
      e.preventDefault();
      if (e.touches.length === 1 && isDragging) {
        const dx = e.touches[0].clientX - prevX;
        const dy = e.touches[0].clientY - prevY;
        spherical.theta -= dx * 0.005;
        spherical.phi = Math.max(0.2, Math.min(Math.PI / 2 - 0.1, spherical.phi + dy * 0.005));
        prevX = e.touches[0].clientX;
        prevY = e.touches[0].clientY;
        updateCamera();
      } else if (e.touches.length === 2) {
        const dx = e.touches[0].clientX - e.touches[1].clientX;
        const dy = e.touches[0].clientY - e.touches[1].clientY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const delta = lastTouchDist - dist;
        spherical.radius = Math.max(2, Math.min(15, spherical.radius + delta * 0.02));
        lastTouchDist = dist;
        updateCamera();
      }
    };
    const onTouchEnd = () => { isDragging = false; };

    canvas.addEventListener("touchstart", onTouchStart, { passive: false });
    canvas.addEventListener("touchmove", onTouchMove, { passive: false });
    canvas.addEventListener("touchend", onTouchEnd);

    // Resize
    const onResize = () => {
      if (!container) return;
      camera.aspect = container.clientWidth / container.clientHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(container.clientWidth, container.clientHeight);
    };
    window.addEventListener("resize", onResize);

    // Animation loop
    let frameId: number;
    let lastState = { ...stateRef.current };

    function animate() {
      frameId = requestAnimationFrame(animate);
      const curr = stateRef.current;
      if (
        curr.ancho !== lastState.ancho ||
        curr.largo !== lastState.largo ||
        curr.altura !== lastState.altura ||
        curr.modulos !== lastState.modulos
      ) {
        rebuildScene();
        lastState = { ...curr };
      }
      renderer.render(scene, camera);
    }
    animate();

    // Cleanup
    cleanupRef.current = () => {
      cancelAnimationFrame(frameId);
      window.removeEventListener("resize", onResize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("pointerleave", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
      canvas.removeEventListener("touchstart", onTouchStart);
      canvas.removeEventListener("touchmove", onTouchMove);
      canvas.removeEventListener("touchend", onTouchEnd);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  useEffect(() => {
    initThree().catch(() => {
      // WebGL not available — handled by parent
    });
    return () => {
      if (cleanupRef.current) cleanupRef.current();
    };
  }, [initThree]);

  return <div ref={containerRef} className="w-full h-full" />;
}

/* ───── WebGL Fallback (sliders + price only) ───── */
function NoWebGLFallback() {
  return (
    <div className="w-full h-full flex flex-col items-center justify-center gap-4 p-8 text-center">
      <AlertTriangle size={40} className="text-accent" />
      <p className="font-heading text-white text-lg font-semibold">
        No se pudo cargar el visor 3D
      </p>
      <p className="font-heading text-body/60 text-sm max-w-md">
        Tu navegador puede no soportar WebGL o hubo un error al renderizar el
        modelo. Podés usar los controles para calcular tu presupuesto igualmente.
      </p>
      <a
        href="#cotizar"
        className="mt-2 bg-accent hover:bg-accent-hover text-white py-3 px-6 rounded-xl font-heading font-semibold transition-colors flex items-center gap-2"
      >
        Solicitar cotización <ArrowRight size={18} />
      </a>
    </div>
  );
}

/* ───── 3D Viewer with WebGL detection ───── */
function Viewer3D({
  ancho,
  largo,
  altura,
  modulos,
}: {
  ancho: number;
  largo: number;
  altura: number;
  modulos: number;
}) {
  const [webglOk, setWebglOk] = useState<boolean | null>(null);

  useEffect(() => {
    try {
      const c = document.createElement("canvas");
      const ok = !!(c.getContext("webgl2") || c.getContext("webgl"));
      setWebglOk(ok);
    } catch {
      setWebglOk(false);
    }
  }, []);

  if (webglOk === null) {
    return (
      <div className="w-full h-full flex items-center justify-center text-steel font-heading">
        Cargando modelo 3D...
      </div>
    );
  }

  if (!webglOk) return <NoWebGLFallback />;

  return (
    <ThreeCanvas ancho={ancho} largo={largo} altura={altura} modulos={modulos} />
  );
}

/* ───── Main Component ───── */
export default function Configurator3D() {
  const [ancho, setAncho] = useState(24);
  const [largo, setLargo] = useState(48);
  const [altura, setAltura] = useState(9);
  const [modulos, setModulos] = useState(8);
  const [viewerError, setViewerError] = useState(false);

  const superficie = ancho * largo;
  const precioMin = superficie * 135;
  const precioMax = superficie * 155;

  const formatNumber = (n: number) => n.toLocaleString("es-AR");
  const formatUSD = (n: number) =>
    "USD " + n.toLocaleString("es-AR", { maximumFractionDigits: 0 });

  return (
    <section id="configurador" className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 border border-border rounded-full px-4 py-2 mb-6">
            <span className="text-xs font-heading font-medium tracking-widest text-steel uppercase">
              Diseñá tu nave
            </span>
          </div>
          <h2 className="font-heading font-bold text-3xl sm:text-4xl md:text-5xl text-white">
            Configurador 3D interactivo
          </h2>
        </motion.div>

        <div className="grid lg:grid-cols-[1fr_380px] gap-8">
          {/* 3D Viewer */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl overflow-hidden relative"
            style={{ height: "500px" }}
          >
            {viewerError ? (
              <NoWebGLFallback />
            ) : (
              <ViewerErrorCatcher onError={() => setViewerError(true)}>
                <Viewer3D
                  ancho={ancho}
                  largo={largo}
                  altura={altura}
                  modulos={modulos}
                />
              </ViewerErrorCatcher>
            )}

            {/* AT watermark */}
            <div className="absolute bottom-4 left-4 flex items-center gap-2 opacity-40">
              <div className="w-7 h-7 bg-accent rounded flex items-center justify-center">
                <span className="font-heading font-bold text-white text-xs">
                  AT
                </span>
              </div>
              <span className="font-heading text-xs text-white tracking-wider">
                ALL TRADE STEEL
              </span>
            </div>

            {/* Controls hint */}
            {!viewerError && (
              <div className="absolute top-4 right-4 text-xs text-body/30 font-heading flex items-center gap-1">
                <RotateCcw size={12} /> Arrastrá para rotar
              </div>
            )}
          </motion.div>

          {/* Controls panel */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="bg-card border border-border rounded-2xl p-6 flex flex-col"
          >
            <h3 className="font-heading font-semibold text-white text-lg mb-6">
              Dimensiones
            </h3>

            {/* Sliders */}
            <div className="space-y-5 flex-1">
              <SliderControl
                label="Ancho"
                value={ancho}
                min={12}
                max={35}
                unit="m"
                onChange={setAncho}
              />
              <SliderControl
                label="Largo"
                value={largo}
                min={15}
                max={80}
                unit="m"
                onChange={setLargo}
              />
              <SliderControl
                label="Altura cumbrera"
                value={altura}
                min={5}
                max={14}
                unit="m"
                onChange={setAltura}
              />
              <SliderControl
                label="Módulos"
                value={modulos}
                min={3}
                max={16}
                unit=""
                onChange={setModulos}
              />
            </div>

            {/* Summary */}
            <div className="border-t border-border pt-5 mt-5 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-body/60 font-heading">Superficie</span>
                <span className="text-white font-heading font-semibold">
                  {formatNumber(superficie)} m²
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-body/60 font-heading">
                  Separación módulos
                </span>
                <span className="text-white font-heading font-semibold">
                  {(largo / modulos).toFixed(1)} m
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-body/60 font-heading">
                  Precio estimado
                </span>
                <span className="text-accent font-heading font-bold">
                  {formatUSD(precioMin)} – {formatUSD(precioMax)}
                </span>
              </div>
              <p className="text-xs text-body/30 font-heading">
                *Estimado USD 135–155/m². Precio final sujeto a ingeniería.
              </p>
            </div>

            {/* CTA */}
            <a
              href="#cotizar"
              className="mt-5 bg-accent hover:bg-accent-hover text-white py-3.5 rounded-xl font-heading font-semibold text-center transition-colors flex items-center justify-center gap-2"
            >
              Solicitar cotización formal <ArrowRight size={18} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

/* ───── Error Catcher for 3D Viewer ───── */
import { Component, type ReactNode } from "react";

class ViewerErrorCatcher extends Component<
  { children: ReactNode; onError: () => void },
  { hasError: boolean }
> {
  constructor(props: { children: ReactNode; onError: () => void }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch() {
    this.props.onError();
  }

  render() {
    if (this.state.hasError) return null;
    return this.props.children;
  }
}

/* ───── Slider Control ───── */
function SliderControl({
  label,
  value,
  min,
  max,
  unit,
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  unit: string;
  onChange: (v: number) => void;
}) {
  return (
    <div>
      <div className="flex justify-between mb-2">
        <span className="text-sm text-body/60 font-heading">{label}</span>
        <span className="text-sm text-white font-heading font-semibold">
          {value}
          {unit && ` ${unit}`}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full"
      />
    </div>
  );
}
