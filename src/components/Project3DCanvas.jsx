import { useEffect, useRef } from "react";

const palette = {
  cyan: 0x4bd3d4,
  blue: 0x648cff,
  violet: 0xa783f4,
  green: 0x48c9a2,
  amber: 0xffb45b,
  ink: 0x24344b,
};

function createModel(THREE, type) {
  const group = new THREE.Group();
  const objects = [];
  const materials = {};
  const extraMaterials = [];

  const material = (color, emissive = 0x000000, opacity = 1) => {
    const key = `${color}:${emissive}:${opacity}`;
    if (!materials[key]) {
      materials[key] = new THREE.MeshStandardMaterial({
        color,
        emissive,
        emissiveIntensity: 0.24,
        transparent: opacity < 1,
        opacity,
        metalness: 0.14,
        roughness: 0.4,
      });
    }
    return materials[key];
  };

  const box = (size, color, position, emissive = 0x000000) => {
    const mesh = new THREE.Mesh(
      new THREE.BoxGeometry(...size),
      material(color, emissive),
    );
    mesh.position.set(...position);
    group.add(mesh);
    return mesh;
  };

  const sphere = (radius, color, position, emissive = color) => {
    const mesh = new THREE.Mesh(
      new THREE.SphereGeometry(radius, 20, 16),
      material(color, emissive),
    );
    mesh.position.set(...position);
    group.add(mesh);
    return mesh;
  };

  const line = (start, end, color = palette.ink, opacity = 0.52) => {
    const geometry = new THREE.BufferGeometry().setFromPoints([
      new THREE.Vector3(...start),
      new THREE.Vector3(...end),
    ]);
    const lineMaterial = new THREE.LineBasicMaterial({
      color,
      transparent: true,
      opacity,
    });
    extraMaterials.push(lineMaterial);
    const mesh = new THREE.Line(geometry, lineMaterial);
    group.add(mesh);
    return mesh;
  };

  const addGrid = () => {
    const grid = new THREE.GridHelper(9, 18, 0x6c91bb, 0xa7b6c9);
    grid.position.y = -1.12;
    grid.material.transparent = true;
    grid.material.opacity = 0.18;
    extraMaterials.push(grid.material);
    group.add(grid);
  };

  addGrid();

  if (type === "graph") {
    const nodes = [
      [-2.35, 0.85, 0.1],
      [-1.05, 0.05, -0.65],
      [0.15, 0.85, -0.2],
      [1.3, 0.05, 0.45],
      [2.35, 0.85, -0.3],
      [-2.15, -0.85, -0.35],
      [-0.45, -0.9, 0.6],
      [1.0, -0.85, -0.5],
      [2.4, -0.75, 0.55],
    ];
    const links = [
      [0, 1, "imports"], [0, 2, "contains"], [1, 2, "imports"],
      [1, 5, "imports"], [1, 6, "imports"], [2, 3, "calls"],
      [2, 6, "contains"], [3, 4, "calls"], [3, 6, "calls"],
      [3, 7, "calls"], [4, 8, "calls"], [7, 8, "calls"],
    ];
    const colors = [
      palette.violet, palette.blue, palette.cyan, palette.blue, palette.violet,
      palette.green, palette.cyan, palette.green, palette.amber,
    ];
    const vectors = nodes.map((point) => new THREE.Vector3(...point));
    const pulses = [];
    const edgeMeshes = [];
    const nodeMeshes = [];
    const halos = [];

    links.forEach(([from, to, relation], index) => {
      const edge = line(nodes[from], nodes[to], colors[to], 0.45);
      edgeMeshes.push({ mesh: edge, relation, from, to });
      if (index % 2 === 0) {
        const pulse = sphere(0.055, palette.cyan, nodes[from], palette.cyan);
        pulses.push({
          mesh: pulse,
          from: vectors[from],
          to: vectors[to],
          relation,
          offset: index * 0.17,
        });
      }
    });
    nodes.forEach((position, index) => {
      const node = sphere(
        index === 2 ? 0.29 : 0.21,
        colors[index],
        position,
        colors[index],
      );
      nodeMeshes.push(node);
      const halo = new THREE.Mesh(
        new THREE.TorusGeometry(index === 2 ? 0.38 : 0.28, 0.012, 6, 36),
        new THREE.MeshBasicMaterial({
          color: colors[index],
          transparent: true,
          opacity: 0.55,
        }),
      );
      extraMaterials.push(halo.material);
      halo.position.set(...position);
      halo.rotation.x = Math.PI / 2.7;
      group.add(halo);
      halos.push(halo);
    });
    objects.push((time, controls) => {
      const mode = controls.graphMode || "all";
      const activeEdges = edgeMeshes.filter(
        ({ relation }) => mode === "all" || relation === mode,
      );
      const activeNodes = new Set(activeEdges.flatMap(({ from, to }) => [from, to]));
      edgeMeshes.forEach(({ mesh, relation }) => {
        mesh.material.opacity = mode === "all" || relation === mode ? 0.7 : 0.08;
      });
      nodeMeshes.forEach((node, index) => {
        const scale = activeNodes.has(index) ? 1 : 0.75;
        node.scale.setScalar(scale);
        halos[index].material.opacity = activeNodes.has(index) ? 0.7 : 0.12;
      });
      pulses.forEach(({ mesh, from, to, offset, relation }) => {
        mesh.visible = mode === "all" || relation === mode;
        const progress = (time * 0.28 + offset) % 1;
        mesh.position.lerpVectors(from, to, progress);
      });
    });
  }

  if (type === "transactions") {
    const stations = [-2.55, -0.85, 0.85, 2.55];
    const stationColors = [palette.blue, palette.cyan, palette.violet, palette.green];
    const stationHeads = [];
    stations.forEach((x, index) => {
      const color = stationColors[index];
      box([1.25, 0.16, 1], color, [x, -0.86, 0], color);
      box(
        [0.52, 0.68 + (index % 2) * 0.12, 0.52],
        color,
        [x, -0.39 + (index % 2) * 0.06, 0],
        color,
      );
      const head = box(
        [0.72, 0.055, 0.7],
        0xeaf3ff,
        [x, 0.02 + (index % 2) * 0.06, 0],
      );
      stationHeads.push(head);
    });
    line([-3.4, -0.73, -0.62], [3.4, -0.73, -0.62], palette.ink, 0.4);
    line([-3.4, -0.73, 0.62], [3.4, -0.73, 0.62], palette.ink, 0.4);
    const packets = Array.from({ length: 8 }, (_, index) =>
      box(
        [0.16, 0.16, 0.16],
        index % 2 ? palette.amber : palette.cyan,
        [-3.4, -0.47, 0],
        index % 2 ? palette.amber : palette.cyan,
      ),
    );
    objects.push((time, controls, reduceMotion) => {
      const progress = Math.max(0, Math.min(1, (controls.progress || 0) / 100));
      packets.forEach((packet, index) => {
        const packetProgress = Math.max(0, progress - index * 0.02);
        packet.position.x = -3.4 + packetProgress * 6.8;
        packet.position.y =
          -0.51 + (reduceMotion ? 0 : Math.sin(time * 5 + index) * 0.035);
      });
      stationHeads.forEach((head, index) => {
        head.scale.y = index <= progress * stationHeads.length ? 1.8 : 1;
      });
    });
  }

  if (type === "memory") {
    const pagePositions = [
      [-2.65, 0.72, -0.35],
      [-2.65, 0, 0.25],
      [-2.65, -0.72, -0.25],
    ];
    const framePositions = [
      [2.45, 0.72, 0.25],
      [2.45, 0, -0.3],
      [2.45, -0.72, 0.35],
    ];
    const pageColors = [palette.blue, palette.cyan, palette.violet];
    const tablePositions = [
      [-0.15, 0.7, 0],
      [-0.15, 0, 0],
      [-0.15, -0.7, 0],
    ];
    const mapping = [1, 2, 0];
    const pulses = [];
    const pageBoxes = [];
    const frameBoxes = [];
    const routes = [];

    pagePositions.forEach((position, index) => {
      pageBoxes.push(box([0.82, 0.45, 0.62], pageColors[index], position, pageColors[index]));
      const table = tablePositions[index];
      box([0.72, 0.33, 0.8], palette.ink, table, palette.blue);
      const frame = framePositions[mapping[index]];
      frameBoxes[mapping[index]] = box(
        [0.9, 0.48, 0.7],
        pageColors[index],
        frame,
        pageColors[index],
      );
      const toTable = line(position, table, pageColors[index], 0.55);
      const toFrame = line(table, frame, pageColors[index], 0.55);
      routes.push({ page: index, lines: [toTable, toFrame] });
      const pulse = sphere(0.07, palette.amber, position, palette.amber);
      pulses.push({
        mesh: pulse,
        start: new THREE.Vector3(...position),
        middle: new THREE.Vector3(...table),
        end: new THREE.Vector3(...frame),
        offset: index * 0.34,
      });
    });
    objects.push((time, controls) => {
      const selectedPage = Math.max(0, Math.min(2, controls.selectedPage || 0));
      pageBoxes.forEach((page, index) => {
        page.scale.setScalar(index === selectedPage ? 1.16 : 0.9);
      });
      frameBoxes.forEach((frame, index) => {
        frame.scale.setScalar(index === mapping[selectedPage] ? 1.14 : 0.92);
      });
      routes.forEach(({ page, lines }) => {
        lines.forEach((route) => {
          route.material.opacity = page === selectedPage ? 0.95 : 0.12;
        });
      });
      pulses.forEach(({ mesh, start, middle, end, offset }, index) => {
        mesh.visible = index === selectedPage;
        const progress = (time * 0.25 + offset) % 1;
        if (progress < 0.5) {
          mesh.position.lerpVectors(start, middle, progress * 2);
        } else {
          mesh.position.lerpVectors(middle, end, (progress - 0.5) * 2);
        }
      });
    });
  }

  if (type === "audio") {
    const barMaterials = [
      material(palette.blue, palette.blue),
      material(palette.cyan, palette.cyan),
      material(palette.violet, palette.violet),
      material(palette.green, palette.green),
    ];
    const bars = [];
    const columns = 18;
    const rows = 6;
    for (let component = 0; component < 2; component += 1) {
      for (let column = 0; column < columns; column += 1) {
        for (let row = 0; row < rows; row += 1) {
          const offset = component * 0.9;
          const wave = Math.abs(
            Math.sin(column * 0.47 + row * 0.31 + offset) *
              Math.cos(column * 0.19 - row * 0.63 + offset),
          );
          const height = 0.12 + wave * 0.75;
          const mesh = new THREE.Mesh(
            new THREE.BoxGeometry(0.12, 1, 0.12),
            barMaterials[Math.min(3, Math.floor((height / 0.9) * 4))],
          );
          const baseZ =
            (row - (rows - 1) / 2) * 0.17 + (component === 0 ? -0.28 : 0.28);
          mesh.position.set(
            (column - columns / 2) * 0.17,
            -0.75 + height / 2,
            baseZ,
          );
          mesh.scale.y = height;
          mesh.userData = { height, column, row, component, baseZ };
          group.add(mesh);
          bars.push(mesh);
        }
      }
    }
    const scan = box([0.035, 1.35, 1.7], palette.amber, [-1.55, -0.1, 0], palette.amber);
    scan.material.transparent = true;
    scan.material.opacity = 0.48;
    objects.push((time, controls, reduceMotion) => {
      const separation = Math.max(0, Math.min(100, controls.separation || 0)) / 100;
      const spread = separation * 0.9;
      if (!reduceMotion) scan.position.x = -1.55 + ((time * 0.3) % 3.1);
      bars.forEach((bar) => {
        const { height, column, row, component, baseZ } = bar.userData;
        const modulation = reduceMotion
          ? 1
          : 0.82 + Math.sin(time * 2.1 + column * 0.36 + row * 0.22) * 0.18;
        bar.scale.y = height * modulation;
        bar.position.y = -0.75 + bar.scale.y / 2;
        bar.position.z = baseZ + (component === 0 ? -spread : spread);
      });
    });
  }

  return {
    group,
    update(time, controls, reduceMotion = false) {
      objects.forEach((updateObject) => updateObject(time, controls, reduceMotion));
    },
    dispose() {
      group.traverse((object) => {
        object.geometry?.dispose();
      });
      new Set([...Object.values(materials), ...extraMaterials]).forEach((entry) =>
        entry.dispose(),
      );
    },
  };
}

export default function Project3DCanvas({
  type,
  angle,
  controls,
  ready,
  onReady,
  onFallback,
}) {
  const containerRef = useRef(null);
  const canvasRef = useRef(null);
  const targetRotation = useRef({ x: 0.2, y: 0.35 });
  const controlsRef = useRef(controls);
  const dragRef = useRef(null);
  const previousAngle = useRef(angle);

  useEffect(() => {
    controlsRef.current = controls;
  }, [controls]);

  useEffect(() => {
    let active = true;
    let visible = false;
    let frame = 0;
    let renderer;
    let scene;
    let camera;
    let model;
    let resizeObserver;
    let resizeHandler;
    let observer;
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reduceMotion = motionQuery.matches;
    const onMotionChange = (event) => {
      reduceMotion = event.matches;
    };
    motionQuery.addEventListener("change", onMotionChange);

    const renderLoop = (timestamp) => {
      if (!active || !visible || !renderer || !scene || !model) return;
      const time = timestamp / 1000;
      if (!reduceMotion) {
        targetRotation.current.y += 0.00035;
      }
      model.update(reduceMotion ? 0 : time, controlsRef.current, reduceMotion);
      if (reduceMotion) {
        model.group.rotation.set(targetRotation.current.x, targetRotation.current.y, 0);
      } else {
        model.group.rotation.x += (targetRotation.current.x - model.group.rotation.x) * 0.045;
        model.group.rotation.y += (targetRotation.current.y - model.group.rotation.y) * 0.045;
      }
      renderer.render(scene, camera);
      frame = window.requestAnimationFrame(renderLoop);
    };

    const setVisible = (nextVisible) => {
      visible = nextVisible;
      if (visible && !frame && renderer) {
        frame = window.requestAnimationFrame(renderLoop);
      } else if (!visible && frame) {
        window.cancelAnimationFrame(frame);
        frame = 0;
      }
    };

    const initialize = async () => {
      try {
        const { THREE_RUNTIME: THREE } = await import("./project3dRuntime");
        if (!active || !canvasRef.current || !containerRef.current) return;

        const canvas = canvasRef.current;
        const bounds = containerRef.current.getBoundingClientRect();
        renderer = new THREE.WebGLRenderer({
          canvas,
          alpha: true,
          antialias: true,
          powerPreference: "low-power",
        });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
        renderer.setSize(Math.max(bounds.width, 1), Math.max(bounds.height, 1), false);
        renderer.setClearColor(0x000000, 0);
        renderer.outputColorSpace = THREE.SRGBColorSpace;

        scene = new THREE.Scene();
        camera = new THREE.PerspectiveCamera(
          34,
          Math.max(bounds.width, 1) / Math.max(bounds.height, 1),
          0.1,
          60,
        );
        camera.position.set(0, 3.9, 8.5);
        camera.lookAt(0, -0.05, 0);
        scene.add(new THREE.HemisphereLight(0xdceeff, 0x34405b, 2.2));
        const keyLight = new THREE.DirectionalLight(0xffffff, 2.8);
        keyLight.position.set(-4, 7, 5);
        scene.add(keyLight);
        const rimLight = new THREE.PointLight(0x56c8ff, 18, 12);
        rimLight.position.set(3, 2.5, -3);
        scene.add(rimLight);

        model = createModel(THREE, type);
        scene.add(model.group);
        targetRotation.current = { x: 0.2, y: 0.35 + angle * Math.PI * 0.55 };

        resizeHandler = () => {
          if (!containerRef.current || !renderer) return;
          const size = containerRef.current.getBoundingClientRect();
          renderer.setSize(Math.max(size.width, 1), Math.max(size.height, 1), false);
          camera.aspect = Math.max(size.width, 1) / Math.max(size.height, 1);
          camera.updateProjectionMatrix();
        };
        if (window.ResizeObserver) {
          resizeObserver = new ResizeObserver(resizeHandler);
          resizeObserver.observe(containerRef.current);
        } else {
          window.addEventListener("resize", resizeHandler);
        }
        onReady();
        if (visible) setVisible(true);
      } catch (error) {
        console.error(`Unable to start the ${type} 3D preview.`, error);
        if (active) onFallback();
      }
    };

    if (window.IntersectionObserver) {
      observer = new IntersectionObserver(
        ([entry]) => {
          if (entry.isIntersecting && !renderer) initialize();
          setVisible(entry.isIntersecting);
        },
        { rootMargin: "100px" },
      );
      observer.observe(containerRef.current);
    } else {
      visible = true;
      initialize();
    }

    return () => {
      active = false;
      observer?.disconnect();
      resizeObserver?.disconnect();
      if (resizeHandler) window.removeEventListener("resize", resizeHandler);
      motionQuery.removeEventListener("change", onMotionChange);
      if (frame) window.cancelAnimationFrame(frame);
      model?.dispose();
      renderer?.dispose();
      renderer?.forceContextLoss();
    };
  }, [onFallback, onReady, type]);

  useEffect(() => {
    targetRotation.current.y += (angle - previousAngle.current) * Math.PI * 0.55;
    previousAngle.current = angle;
  }, [angle]);

  const onPointerDown = (event) => {
    dragRef.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event) => {
    if (!dragRef.current) return;
    const deltaX = event.clientX - dragRef.current.x;
    const deltaY = event.clientY - dragRef.current.y;
    targetRotation.current.y += deltaX * 0.009;
    targetRotation.current.x = Math.max(
      -0.75,
      Math.min(0.75, targetRotation.current.x + deltaY * 0.006),
    );
    dragRef.current = { x: event.clientX, y: event.clientY };
  };

  const onKeyDown = (event) => {
    const rotations = {
      ArrowLeft: [0, -0.18],
      ArrowRight: [0, 0.18],
      ArrowUp: [-0.14, 0],
      ArrowDown: [0.14, 0],
    };
    const rotation = rotations[event.key];
    if (!rotation) return;
    event.preventDefault();
    targetRotation.current.x = Math.max(
      -0.75,
      Math.min(0.75, targetRotation.current.x + rotation[0]),
    );
    targetRotation.current.y += rotation[1];
  };

  return (
    <div
      ref={containerRef}
      className="project-3d-layer"
      data-angle={angle}
      data-ready={ready}
    >
      <canvas
        ref={canvasRef}
        className="project-3d-layer__canvas"
        role="img"
        aria-label={`Interactive 3D ${type} visualization. Drag to orbit, or focus and use the arrow keys.`}
        aria-hidden={!ready}
        tabIndex={ready ? 0 : -1}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={() => { dragRef.current = null; }}
        onPointerCancel={() => { dragRef.current = null; }}
        onKeyDown={onKeyDown}
      />
    </div>
  );
}
