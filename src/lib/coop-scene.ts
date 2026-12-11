import * as THREE from 'three';
import type { FlockBird } from './flock';

function release(root: THREE.Object3D) {
  const geometries = new Set<THREE.BufferGeometry>(),
    materials = new Set<THREE.Material>();
  root.traverse((object) => {
    if (object instanceof THREE.Mesh) {
      geometries.add(object.geometry);
      const list = Array.isArray(object.material)
        ? object.material
        : [object.material];
      list.forEach((material) => materials.add(material));
    }
  });
  geometries.forEach((geometry) => geometry.dispose());
  materials.forEach((material) => material.dispose());
}
function material(color: string) {
  return new THREE.MeshStandardMaterial({ color, roughness: 0.75 });
}
function mesh(
  parent: THREE.Object3D,
  geometry: THREE.BufferGeometry,
  mat: THREE.Material,
  position: number[],
  scale = [1, 1, 1],
) {
  const object = new THREE.Mesh(geometry, mat);
  object.position.set(position[0], position[1], position[2]);
  object.scale.set(scale[0], scale[1], scale[2]);
  object.castShadow = true;
  object.receiveShadow = true;
  parent.add(object);
  return object;
}
function ball(
  parent: THREE.Object3D,
  mat: THREE.Material,
  position: number[],
  scale: number[],
) {
  return mesh(
    parent,
    new THREE.SphereGeometry(1, 24, 16),
    mat,
    position,
    scale,
  );
}
function box(
  parent: THREE.Object3D,
  mat: THREE.Material,
  position: number[],
  scale: number[],
) {
  return mesh(
    parent,
    new THREE.BoxGeometry(...(scale as [number, number, number])),
    mat,
    position,
  );
}

function chicken(stage: number, color: string) {
  const root = new THREE.Group(),
    feathers = material(color),
    cream = material('#fff0ce'),
    beak = material('#f59b13'),
    comb = material('#e93642'),
    eyes = material('#3c3734'),
    cheeks = material('#e7aaa0');
  let wing: THREE.Mesh | undefined, head: THREE.Group | undefined;
  if (stage < 2) {
    const egg = ball(root, feathers, [0, 0.67, 0], [0.42, 0.6, 0.42]);
    const vertices = egg.geometry.getAttribute('position');
    for (let i = 0; i < vertices.count; i++) {
      const taper = 1 - vertices.getY(i) * 0.16;
      vertices.setX(i, vertices.getX(i) * taper);
      vertices.setZ(i, vertices.getZ(i) * taper);
    }
    egg.geometry.computeVertexNormals();
    for (const x of [-0.13, 0.13])
      ball(root, eyes, [x, 0.7, 0.375], [0.035, 0.05, 0.025]);
    for (const x of [-0.24, 0.24])
      ball(root, cheeks, [x, 0.6, 0.33], [0.075, 0.035, 0.025]);
    if (stage === 1) {
      const points = [
        [-0.04, 1.23, 0.13],
        [0.07, 1.07, 0.29],
        [-0.08, 0.96, 0.35],
        [0.06, 0.86, 0.4],
      ].map((p) => new THREE.Vector3(...(p as [number, number, number])));
      for (let i = 0; i < points.length - 1; i++) {
        const tube = new THREE.TubeGeometry(
          new THREE.LineCurve3(points[i], points[i + 1]),
          1,
          0.012,
          5,
          false,
        );
        mesh(root, tube, material('#927857'), [0, 0, 0]);
      }
    }
  } else {
    const adult = stage === 4;
    ball(
      root,
      feathers,
      [0, 0.64, 0],
      adult ? [0.52, 0.48, 0.56] : [0.4, 0.38, 0.4],
    );
    head = new THREE.Group();
    head.position.set(0, adult ? 1.13 : 1, 0.19);
    root.add(head);
    ball(
      head,
      feathers,
      [0, 0, 0],
      adult ? [0.35, 0.36, 0.35] : [0.31, 0.31, 0.31],
    );
    for (const x of [-0.12, 0.12]) {
      ball(head, eyes, [x, 0.05, 0.29], [0.037, 0.052, 0.032]);
      ball(
        head,
        material('#ffffff'),
        [x - 0.008, 0.065, 0.316],
        [0.009, 0.012, 0.006],
      );
    }
    for (const x of [-0.22, 0.22])
      ball(head, cheeks, [x, -0.05, 0.25], [0.067, 0.03, 0.02]);
    const nose = mesh(
      head,
      new THREE.ConeGeometry(0.105, 0.23, 4),
      beak,
      [0, -0.04, 0.36],
    );
    nose.rotation.x = Math.PI / 2;
    wing = ball(
      root,
      feathers,
      [0.4, 0.68, 0.04],
      adult ? [0.14, 0.28, 0.32] : [0.1, 0.19, 0.24],
    );
    wing.rotation.z = -0.2;
    ball(
      root,
      feathers,
      [-0.4, 0.68, 0.04],
      adult ? [0.14, 0.28, 0.32] : [0.1, 0.19, 0.24],
    );
    if (adult) {
      for (const [x, y] of [
        [-0.15, 0.3],
        [0, 0.39],
        [0.15, 0.3],
      ])
        ball(head, comb, [x, y, -0.01], [0.12, 0.16, 0.1]);
      ball(head, comb, [0, -0.35, 0.13], [0.085, 0.14, 0.065]);
      for (const x of [-0.15, 0, 0.15]) {
        const tail = ball(root, feathers, [x, 0.93, -0.45], [0.15, 0.38, 0.12]);
        tail.rotation.x = -0.5;
        tail.rotation.z = -x * 2;
      }
    } else {
      const tuft = ball(head, feathers, [0, 0.28, -0.04], [0.055, 0.16, 0.055]);
      tuft.rotation.z = -0.4;
    }
    for (const x of [-0.19, 0.19]) {
      mesh(root, new THREE.CylinderGeometry(0.033, 0.033, 0.22, 8), beak, [
        x,
        0.2,
        0.02,
      ]);
      ball(root, beak, [x, 0.105, 0.09], [0.12, 0.035, 0.13]);
    }
    if (stage === 2) {
      const shell = mesh(
        root,
        new THREE.SphereGeometry(
          0.48,
          24,
          12,
          0,
          Math.PI * 2,
          Math.PI / 2,
          Math.PI / 2,
        ),
        cream,
        [0, 0.55, 0],
      );
      shell.scale.y = 0.9;
      const cap = mesh(
        root,
        new THREE.SphereGeometry(0.31, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2),
        cream,
        [0.04, 1.31, 0.16],
      );
      cap.rotation.z = -0.25;
    }
  }
  return { root, feathers, wing, head, stage };
}

export function createCoopScene(
  host: HTMLDivElement,
  onSelect: (id: string) => void,
  onFailure: () => void,
) {
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFShadowMap;
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.setClearColor('#bce6a4', 1);
  host.appendChild(renderer.domElement);
  renderer.domElement.setAttribute('aria-hidden', 'true');
  const scene = new THREE.Scene(),
    camera = new THREE.OrthographicCamera(-7, 7, 5, -5, 0.1, 80);
  scene.add(new THREE.HemisphereLight('#fff9e9', '#45884b', 1.8));
  const sunlight = new THREE.DirectionalLight('#fff3da', 2.5);
  sunlight.position.set(-5, 10, 6);
  sunlight.castShadow = true;
  sunlight.shadow.mapSize.set(1024, 1024);
  sunlight.shadow.camera.left = -10;
  sunlight.shadow.camera.right = 10;
  sunlight.shadow.camera.top = 10;
  sunlight.shadow.camera.bottom = -10;
  sunlight.shadow.normalBias = 0.04;
  scene.add(sunlight);
  const environment = new THREE.Group();
  scene.add(environment);
  const grass = material('#65b936'),
    wood = material('#bb7d35'),
    darkWood = material('#754321'),
    wall = material('#edb84b'),
    roof = material('#d64e2f');
  const ground = mesh(
    environment,
    new THREE.CylinderGeometry(6.3, 6.5, 0.35, 64),
    grass,
    [0, -0.2, 0.2],
    [1, 1, 1],
  );
  box(environment, wall, [0, 0.95, -3], [2.6, 1.9, 1.7]);
  // The ridge runs along the house's Z axis; both roof slopes are symmetric.
  const gable = new THREE.Shape();
  gable.moveTo(-1.3, 0);
  gable.lineTo(1.3, 0);
  gable.lineTo(0, 0.68);
  gable.closePath();
  mesh(
    environment,
    new THREE.ExtrudeGeometry(gable, { depth: 1.7, bevelEnabled: false }),
    wall,
    [0, 1.9, -3.85],
  );
  const roofAngle = Math.atan2(0.8, 1.55),
    roofWidth = Math.hypot(1.55, 0.8);
  for (const side of [-1, 1]) {
    const slope = box(
      environment,
      roof,
      [side * 0.775, 2.25, -3],
      [roofWidth, 0.14, 2.15],
    );
    slope.rotation.z = -side * roofAngle;
  }
  box(environment, darkWood, [0, 0.52, -2.12], [0.65, 1.05, 0.06]);
  box(environment, wood, [0, 0.03, -1.6], [0.85, 0.08, 1.05]);
  const windowMat = material('#798f8d');
  box(environment, windowMat, [0.86, 1.22, -2.12], [0.5, 0.47, 0.05]);
  box(environment, wood, [0.86, 1.22, -2.07], [0.05, 0.5, 0.05]);
  box(environment, wood, [0.86, 1.22, -2.07], [0.5, 0.05, 0.05]);
  for (let i = 0; i < 19; i++) {
    const angle = (i / 18) * Math.PI;
    const x = Math.cos(angle) * 5.6,
      z = Math.sin(angle) * 5.1 + 0.2;
    box(environment, wood, [x, 0.4, z], [0.13, 0.85, 0.13]);
    if (i < 18) {
      const next = ((i + 1) / 18) * Math.PI;
      const nx = Math.cos(next) * 5.6,
        nz = Math.sin(next) * 5.1 + 0.2;
      for (const y of [0.3, 0.62]) {
        const rail = box(
          environment,
          wood,
          [(x + nx) / 2, y, (z + nz) / 2],
          [Math.hypot(nx - x, nz - z), 0.09, 0.09],
        );
        rail.rotation.y = -Math.atan2(nz - z, nx - x);
      }
    }
  }
  for (const [x, z] of [
    [-4, -2],
    [4, -2],
    [4.3, 0.1],
    [-4, 0.4],
  ]) {
    const bush = new THREE.Group();
    bush.position.set(x, 0, z);
    environment.add(bush);
    for (let i = 0; i < 3; i++)
      ball(
        bush,
        material(i % 2 ? '#25873d' : '#3da345'),
        [(i - 1) * 0.3, 0.3 + (i % 2) * 0.2, 0],
        [0.4, 0.4, 0.4],
      );
  }
  const birds = new Map<
    string,
    {
      visual: ReturnType<typeof chicken>;
      base: THREE.Group;
      ring: THREE.Mesh;
      position: THREE.Vector3;
      seed: number;
    }
  >();
  let selected = '',
    preview = false,
    frame = 0,
    jumpAt = -10,
    disposed = false,
    visible = true,
    spin = 0;
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
  const raycaster = new THREE.Raycaster(),
    pointer = new THREE.Vector2();
  let press: { id: number; x: number; y: number } | null = null;
  function beginPick(event: PointerEvent) {
    if (event.isPrimary && event.button === 0)
      press = { id: event.pointerId, x: event.clientX, y: event.clientY };
  }
  function cancelPick() {
    press = null;
  }
  function pick(event: PointerEvent) {
    const start = press;
    press = null;
    if (
      !start ||
      start.id !== event.pointerId ||
      Math.hypot(event.clientX - start.x, event.clientY - start.y) > 8
    )
      return;
    const bounds = renderer.domElement.getBoundingClientRect();
    pointer.set(
      ((event.clientX - bounds.left) / bounds.width) * 2 - 1,
      (-(event.clientY - bounds.top) / bounds.height) * 2 + 1,
    );
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster
      .intersectObjects(
        [...birds.values()].map((b) => b.base),
        true,
      )
      .find((hit) => hit.object.userData.categoryId);
    if (hit) {
      jumpAt = performance.now() / 1000;
      onSelect(hit.object.userData.categoryId);
    }
  }
  renderer.domElement.addEventListener('pointerdown', beginPick);
  renderer.domElement.addEventListener('pointerup', pick);
  renderer.domElement.addEventListener('pointercancel', cancelPick);
  renderer.domElement.addEventListener('pointerleave', cancelPick);
  const lost = (event: Event) => {
    event.preventDefault();
    onFailure();
  };
  renderer.domElement.addEventListener('webglcontextlost', lost);
  const resize = () => {
    const width = host.clientWidth,
      height = host.clientHeight;
    if (!width || !height) return;
    renderer.setSize(width, height, false);
    const aspect = width / height;
    const extent = aspect < 1 ? 6.7 / aspect : 6.4;
    camera.left = -extent * aspect;
    camera.right = extent * aspect;
    camera.top = extent;
    camera.bottom = -extent;
    camera.updateProjectionMatrix();
  };
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  const intersection = new IntersectionObserver((entries) => {
    visible = entries[0]?.isIntersecting ?? true;
  });
  intersection.observe(host);
  const changeVisibility = () => {
    visible = !document.hidden;
  };
  document.addEventListener('visibilitychange', changeVisibility);
  function update(
    flock: FlockBird[],
    selection: string,
    adultPreview: boolean,
  ) {
    selected = selection;
    preview = adultPreview;
    const rows = Math.ceil(flock.length / 3),
      depth = Math.max(1, rows / 3);
    ground.scale.z = depth;
    for (const [id, bird] of birds)
      if (!flock.some((item) => item.id === id)) {
        scene.remove(bird.base);
        release(bird.base);
        birds.delete(id);
      }
    flock.forEach((item, i) => {
      const stage = preview && selected === item.id ? 4 : item.index;
      let bird = birds.get(item.id);
      if (!bird) {
        const base = new THREE.Group(),
          position = new THREE.Vector3(
            ((i % 3) - 1) * 2.35,
            0,
            Math.floor(i / 3) * 1.85 - 1,
          );
        base.position.copy(position);
        scene.add(base);
        const nest = mesh(
          base,
          new THREE.TorusGeometry(0.65, 0.09, 8, 32),
          material('#e0aa28'),
          [0, 0.06, 0],
        );
        nest.rotation.x = Math.PI / 2;
        const ring = mesh(
          base,
          new THREE.TorusGeometry(0.82, 0.035, 6, 40),
          new THREE.MeshBasicMaterial({ color: '#437c66' }),
          [0, 0.08, 0],
        );
        ring.rotation.x = Math.PI / 2;
        bird = {
          visual: chicken(stage, item.feathers),
          base,
          ring,
          position,
          seed: i * 1.7,
        };
        base.add(bird.visual.root);
        birds.set(item.id, bird);
      }
      if (bird.visual.stage !== stage) {
        bird.base.remove(bird.visual.root);
        release(bird.visual.root);
        bird.visual = chicken(stage, item.feathers);
        bird.base.add(bird.visual.root);
      }
      bird.visual.feathers.color.set(item.feathers);
      bird.ring.visible = selected === item.id;
      bird.base.traverse((object) => (object.userData.categoryId = item.id));
    });
    const centerZ = Math.max(0, (rows - 1) * 0.7);
    camera.position.set(8, 9 + rows * 0.3, 11 + rows);
    camera.lookAt(0, 0.2, centerZ);
    resize();
    render(performance.now());
  }
  function render(now: number) {
    if (disposed) return;
    const t = now / 1000;
    for (const [id, bird] of birds) {
      const moving = !reduceMotion.matches;
      const root = bird.visual.root;
      const jumping =
        id === selected ? Math.max(0, 1 - (t - jumpAt) / 0.65) : 0;
      root.position.y = moving
        ? Math.sin(t * 2 + bird.seed) * 0.025 +
          Math.sin(jumping * Math.PI) * 0.55
        : 0;
      root.rotation.z =
        moving && bird.visual.stage < 2
          ? Math.sin(t * 2 + bird.seed) * 0.055
          : 0;
      root.rotation.y =
        0.2 + spin + (moving ? Math.sin(t * 0.55 + bird.seed) * 0.18 : 0);
      if (bird.visual.wing)
        bird.visual.wing.rotation.z = moving
          ? -0.2 + Math.sin(t * 3 + bird.seed) * 0.15
          : -0.2;
      if (bird.visual.head)
        bird.visual.head.rotation.y = moving
          ? Math.sin(t * 0.8 + bird.seed) * 0.18
          : 0;
      bird.ring.rotation.z = t * 0.3;
    }
    renderer.render(scene, camera);
  }
  let last = 0;
  function animate(now: number) {
    if (disposed) return;
    frame = requestAnimationFrame(animate);
    if (visible && !document.hidden && now - last > 1000 / 30) {
      last = now;
      render(now);
    }
  }
  resize();
  frame = requestAnimationFrame(animate);
  return {
    update,
    hop() {
      jumpAt = performance.now() / 1000;
    },
    rotate() {
      spin += Math.PI / 4;
      render(performance.now());
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(frame);
      observer.disconnect();
      intersection.disconnect();
      document.removeEventListener('visibilitychange', changeVisibility);
      renderer.domElement.removeEventListener('pointerdown', beginPick);
      renderer.domElement.removeEventListener('pointerup', pick);
      renderer.domElement.removeEventListener('pointercancel', cancelPick);
      renderer.domElement.removeEventListener('pointerleave', cancelPick);
      renderer.domElement.removeEventListener('webglcontextlost', lost);
      release(scene);
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
