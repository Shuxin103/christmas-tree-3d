import * as THREE from 'three';

/**
 * 温馨卡通童话圣诞村氛围组件：
 * 围绕圣诞树打造暖融融的绘本风冬夜小镇——
 * 1. 3 座发光暖窗姜饼童话小屋（厚厚奶油积雪屋顶 + 温暖壁炉窗光 + 屋门圣诞花环 + 袅袅上升的卡通白烟）
 * 2. 环绕广场 4 盏维多利亚街灯之间的悬链暖黄小彩灯串（营造被灯光温柔环抱的欧洲圣诞集市感）
 * 3. 红白条纹巨型卡通拐杖糖 + 树池周边暖光童话小灯桩
 * 4. 载满礼物的迷你红色圣诞雪橇 & 红鼻子萌系卡通小驯鹿鲁道夫
 */

function createCandyCaneTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 128;
  canvas.height = 256;
  const ctx = canvas.getContext('2d');
  ctx.fillStyle = '#fff9f4';
  ctx.fillRect(0, 0, 128, 256);

  ctx.fillStyle = '#e81c38';
  for (let y = -128; y < 384; y += 44) {
    ctx.beginPath();
    ctx.moveTo(0, y);
    ctx.lineTo(128, y + 64);
    ctx.lineTo(128, y + 86);
    ctx.lineTo(0, y + 22);
    ctx.closePath();
    ctx.fill();
  }
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(1, 2.5);
  return tex;
}

/** 创建一座温馨可爱的童话奶油雪顶小屋（带发光暖窗、冬青门环与烟囱） */
function createCozyCottage(wallHex, roofHex, mats) {
  const house = new THREE.Group();

  const wallMat = new THREE.MeshStandardMaterial({
    color: wallHex,
    roughness: 0.72,
    metalness: 0.02,
    emissive: new THREE.Color(wallHex).multiplyScalar(0.22),
  });

  // 温暖圆润小屋主体
  const body = new THREE.Mesh(new THREE.BoxGeometry(2.6, 1.9, 2.2), wallMat);
  body.position.y = 0.95;
  house.add(body);

  // 屋檐木梁装饰
  const beam = new THREE.Mesh(new THREE.BoxGeometry(2.74, 0.14, 2.34), mats.wood);
  beam.position.y = 1.88;
  house.add(beam);

  // 尖顶人字屋顶 + 厚实可爱的白色奶油积雪盖
  const roofMat = new THREE.MeshStandardMaterial({
    color: roofHex,
    roughness: 0.65,
    emissive: new THREE.Color(roofHex).multiplyScalar(0.18),
  });
  const roof = new THREE.Mesh(new THREE.ConeGeometry(2.25, 1.55, 4), roofMat);
  roof.rotation.y = Math.PI / 4;
  roof.position.y = 2.66;
  house.add(roof);

  // 屋顶蓬松白雪
  const snowRoof = new THREE.Mesh(new THREE.ConeGeometry(2.30, 1.38, 4), mats.snowCream);
  snowRoof.rotation.y = Math.PI / 4;
  snowRoof.position.y = 2.78;
  house.add(snowRoof);

  // 屋檐边缘可爱一圈圆鼓鼓奶油雪球边
  for (let i = 0; i < 16; i++) {
    const side = Math.floor(i / 4);
    const f = ((i % 4) + 0.5) / 4 - 0.5;
    const puff = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), mats.snowCream);
    puff.scale.set(1.2, 0.72, 1.0);
    if (side === 0) puff.position.set(f * 2.8, 1.96, 1.42);
    else if (side === 1) puff.position.set(f * 2.8, 1.96, -1.42);
    else if (side === 2) puff.position.set(1.42, 1.96, f * 2.6);
    else puff.position.set(-1.42, 1.96, f * 2.6);
    house.add(puff);
  }

  // 红砖烟囱（记录烟囱口坐标用于冒出卡通小暖烟）
  const chimney = new THREE.Mesh(new THREE.BoxGeometry(0.42, 1.15, 0.42), mats.brick);
  chimney.position.set(0.72, 2.88, -0.35);
  const chimneySnow = new THREE.Mesh(new THREE.BoxGeometry(0.50, 0.14, 0.50), mats.snowCream);
  chimneySnow.position.set(0.72, 3.48, -0.35);
  house.add(chimney, chimneySnow);

  // 正面温馨拱形木门 + 小圣诞花环
  const door = new THREE.Mesh(new THREE.BoxGeometry(0.62, 1.05, 0.12), mats.wood);
  door.position.set(0, 0.525, 1.10);
  const doorKnob = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 8), mats.gold);
  doorKnob.position.set(0.20, 0.52, 1.18);
  const wreath = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.048, 8, 18), mats.holly);
  wreath.position.set(0, 0.72, 1.18);
  const wreathBow = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), mats.berryRed);
  wreathBow.position.set(0, 0.56, 1.21);
  house.add(door, doorKnob, wreath, wreathBow);

  // 透出暖融融壁炉光的蜂蜜黄窗户（正面两扇 + 侧面两扇 + 阁楼圆窗）
  const addWarmWindow = (x, y, z, rotY = 0, isRound = false) => {
    const winGroup = new THREE.Group();
    winGroup.position.set(x, y, z);
    winGroup.rotation.y = rotY;

    if (isRound) {
      const frame = new THREE.Mesh(new THREE.TorusGeometry(0.25, 0.045, 8, 18), mats.wood);
      const pane = new THREE.Mesh(new THREE.CircleGeometry(0.24, 18), mats.warmWindow);
      const barH = new THREE.Mesh(new THREE.BoxGeometry(0.48, 0.035, 0.04), mats.wood);
      const barV = new THREE.Mesh(new THREE.BoxGeometry(0.035, 0.48, 0.04), mats.wood);
      winGroup.add(pane, frame, barH, barV);
    } else {
      const pane = new THREE.Mesh(new THREE.PlaneGeometry(0.56, 0.62), mats.warmWindow);
      const frame = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.72, 0.06), mats.wood);
      frame.position.z = -0.035;
      const barH = new THREE.Mesh(new THREE.BoxGeometry(0.60, 0.04, 0.05), mats.wood);
      const barV = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.66, 0.05), mats.wood);
      const sill = new THREE.Mesh(new THREE.BoxGeometry(0.74, 0.09, 0.16), mats.snowCream);
      sill.position.set(0, -0.35, 0.04);
      winGroup.add(frame, pane, barH, barV, sill);
    }
    house.add(winGroup);
  };

  addWarmWindow(-0.78, 0.96, 1.13, 0, false);
  addWarmWindow(0.78, 0.96, 1.13, 0, false);
  addWarmWindow(0, 2.24, 0.95, 0, true);
  addWarmWindow(-1.33, 0.96, 0.0, -Math.PI / 2, false);
  addWarmWindow(1.33, 0.96, 0.0, Math.PI / 2, false);

  // 门前微暖小壁灯
  const porchGlow = new THREE.Mesh(new THREE.SphereGeometry(0.09, 10, 8), mats.warmWindow);
  porchGlow.position.set(0, 1.24, 1.20);
  house.add(porchGlow);

  return { house, chimneyOffset: new THREE.Vector3(0.72, 3.55, -0.35) };
}

/** 创建一根萌系红白条纹巨型卡通拐杖糖 */
function createCandyCane(candyMat) {
  const pts = [
    new THREE.Vector3(0, 0, 0),
    new THREE.Vector3(0, 1.05, 0),
    new THREE.Vector3(0.03, 1.32, 0),
    new THREE.Vector3(0.18, 1.46, 0),
    new THREE.Vector3(0.36, 1.42, 0),
    new THREE.Vector3(0.42, 1.24, 0),
  ];
  const curve = new THREE.CatmullRomCurve3(pts);
  const geo = new THREE.TubeGeometry(curve, 28, 0.095, 12, false);
  const cane = new THREE.Mesh(geo, candyMat);
  // 两端圆帽
  const cap1 = new THREE.Mesh(new THREE.SphereGeometry(0.095, 10, 8), candyMat);
  cap1.position.copy(pts[pts.length - 1]);
  cane.add(cap1);
  return cane;
}

/** 创建载满礼盒的卡通圣诞雪橇 + 萌系红鼻子小驯鹿鲁道夫 */
function createSleighAndReindeer(mats) {
  const sceneGroup = new THREE.Group();

  // 1. 精致红金卡通雪橇
  const sleigh = new THREE.Group();
  const body = new THREE.Mesh(new THREE.BoxGeometry(1.15, 0.48, 0.76), mats.berryRed);
  body.position.set(0, 0.44, 0);
  const backrest = new THREE.Mesh(new THREE.BoxGeometry(0.18, 0.56, 0.78), mats.berryRed);
  backrest.position.set(-0.52, 0.76, 0);
  backrest.rotation.z = 0.24;
  const trimTop = new THREE.Mesh(new THREE.BoxGeometry(1.22, 0.08, 0.82), mats.gold);
  trimTop.position.set(0, 0.69, 0);
  sleigh.add(body, backrest, trimTop);

  // 左右弯曲金色雪橇滑板
  [-0.36, 0.36].forEach((zOff) => {
    const runnerPts = [
      new THREE.Vector3(-0.72, 0.06, zOff),
      new THREE.Vector3(0.55, 0.06, zOff),
      new THREE.Vector3(0.82, 0.22, zOff),
      new THREE.Vector3(0.86, 0.42, zOff),
    ];
    const rGeo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(runnerPts), 20, 0.036, 8, false);
    const runner = new THREE.Mesh(rGeo, mats.gold);
    sleigh.add(runner);

    [-0.32, 0.32].forEach((xOff) => {
      const strut = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.024, 0.26, 6), mats.gold);
      strut.position.set(xOff, 0.19, zOff);
      sleigh.add(strut);
    });
  });

  // 雪橇上装满可爱迷你礼盒
  const g1 = new THREE.Mesh(new THREE.BoxGeometry(0.36, 0.34, 0.36), mats.holly);
  g1.position.set(-0.18, 0.82, 0.08);
  g1.rotation.y = 0.25;
  const g2 = new THREE.Mesh(new THREE.BoxGeometry(0.30, 0.28, 0.30), mats.sakura);
  g2.position.set(0.22, 0.78, -0.10);
  g2.rotation.y = -0.35;
  const g3 = new THREE.Mesh(new THREE.BoxGeometry(0.26, 0.24, 0.26), mats.gold);
  g3.position.set(0.12, 0.98, 0.12);
  sleigh.add(g1, g2, g3);

  sceneGroup.add(sleigh);

  // 2. 萌系卡通红鼻子小驯鹿鲁道夫（在雪橇前方欢快抬头）
  const deer = new THREE.Group();
  deer.position.set(1.55, 0, 0);

  const dBody = new THREE.Mesh(new THREE.CapsuleGeometry(0.24, 0.44, 10, 14), mats.deerCaramel);
  dBody.rotation.z = Math.PI / 2;
  dBody.position.set(0, 0.46, 0);
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.20, 12, 10), mats.creamFur);
  belly.scale.set(1.4, 0.8, 0.88);
  belly.position.set(0, 0.40, 0);
  const tail = new THREE.Mesh(new THREE.SphereGeometry(0.08, 8, 8), mats.creamFur);
  tail.position.set(-0.40, 0.56, 0);
  deer.add(dBody, belly, tail);

  // 四条可爱小短腿
  [[-0.20, -0.13], [-0.20, 0.13], [0.22, -0.13], [0.22, 0.13]].forEach(([lx, lz]) => {
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.048, 0.36, 8), mats.deerCaramel);
    leg.position.set(lx, 0.18, lz);
    const hoof = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.055, 0.06, 8), mats.wood);
    hoof.position.set(lx, 0.03, lz);
    deer.add(leg, hoof);
  });

  // 圆润萌鹿头 + 发光大红鼻 + 奶油鹿角 + 红色圣诞围巾
  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.15, 0.28, 10), mats.deerCaramel);
  neck.position.set(0.32, 0.66, 0);
  neck.rotation.z = -0.22;
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.045, 8, 18), mats.berryRed);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0.31, 0.62, 0);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), mats.deerCaramel);
  head.scale.set(1.18, 0.96, 0.95);
  head.position.set(0.42, 0.88, 0);
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.12, 12, 10), mats.creamFur);
  muzzle.position.set(0.64, 0.84, 0);
  const redNose = new THREE.Mesh(new THREE.SphereGeometry(0.068, 12, 10), mats.rudolphNose);
  redNose.position.set(0.75, 0.86, 0);

  // 豆豆眼与高光 + 腮红
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), mats.eyeBlack);
    eye.position.set(0.56, 0.94, side * 0.14);
    const hl = new THREE.Mesh(new THREE.SphereGeometry(0.014, 6, 6), mats.snowCream);
    hl.position.set(0.59, 0.96, side * 0.155);
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), mats.sakura);
    cheek.position.set(0.55, 0.84, side * 0.19);
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.085, 10, 8), mats.deerCaramel);
    ear.scale.set(0.6, 0.5, 1.3);
    ear.position.set(0.30, 1.02, side * 0.22);

    // 可爱分叉鹿角
    const antler = new THREE.Mesh(new THREE.CylinderGeometry(0.024, 0.032, 0.34, 8), mats.wood);
    antler.position.set(0.38, 1.20, side * 0.12);
    antler.rotation.x = side * 0.32;
    const twig = new THREE.Mesh(new THREE.CylinderGeometry(0.018, 0.022, 0.16, 6), mats.wood);
    twig.position.set(0.43, 1.24, side * 0.19);
    twig.rotation.set(side * 0.6, 0, -0.45);
    deer.add(eye, hl, cheek, ear, antler, twig);
  });

  deer.add(neck, scarf, head, muzzle, redNose);
  sceneGroup.add(deer);

  // 金色缰绳连接驯鹿与雪橇
  const reinPts = [
    new THREE.Vector3(0.55, 0.65, 0),
    new THREE.Vector3(1.15, 0.45, 0),
    new THREE.Vector3(1.80, 0.64, 0),
  ];
  const rein = new THREE.Mesh(
    new THREE.TubeGeometry(new THREE.CatmullRomCurve3(reinPts), 14, 0.016, 6, false),
    mats.gold
  );
  sceneGroup.add(rein);

  return { group: sceneGroup, deer };
}

/**
 * 构建整个温馨卡通童话圣诞村（小屋、暖烟、悬链集市彩灯、拐杖糖、雪橇驯鹿、小灯桩）
 */
export function buildCozyVillage(scene, sharedUniforms) {
  const villageGroup = new THREE.Group();

  const mats = {
    wood: new THREE.MeshStandardMaterial({ color: 0x6b3e24, roughness: 0.78, emissive: 0x1e0e04, emissiveIntensity: 0.24 }),
    brick: new THREE.MeshStandardMaterial({ color: 0x9e3a32, roughness: 0.80, emissive: 0x240a08, emissiveIntensity: 0.22 }),
    snowCream: new THREE.MeshStandardMaterial({ color: 0xfff8f0, roughness: 0.55, emissive: 0x463d38, emissiveIntensity: 0.34 }),
    warmWindow: new THREE.MeshBasicMaterial({ color: 0xffd27a }),
    gold: new THREE.MeshStandardMaterial({ color: 0xf4c44e, roughness: 0.26, metalness: 0.80, emissive: 0x523406, emissiveIntensity: 0.36 }),
    holly: new THREE.MeshStandardMaterial({ color: 0x1ea84c, roughness: 0.48, emissive: 0x083416, emissiveIntensity: 0.32 }),
    berryRed: new THREE.MeshStandardMaterial({ color: 0xe61e3c, roughness: 0.36, emissive: 0x520814, emissiveIntensity: 0.38 }),
    sakura: new THREE.MeshStandardMaterial({ color: 0xff8cb4, roughness: 0.48, emissive: 0x4e1e30, emissiveIntensity: 0.35 }),
    deerCaramel: new THREE.MeshStandardMaterial({ color: 0xc87f46, roughness: 0.65, emissive: 0x44240c, emissiveIntensity: 0.36 }),
    creamFur: new THREE.MeshStandardMaterial({ color: 0xfff0d8, roughness: 0.58, emissive: 0x483c2c, emissiveIntensity: 0.36 }),
    rudolphNose: new THREE.MeshStandardMaterial({ color: 0xff2238, roughness: 0.2, emissive: 0xff1c32, emissiveIntensity: 1.25 }),
    eyeBlack: new THREE.MeshStandardMaterial({ color: 0x161218, roughness: 0.14 }),
  };

  // 1. 3 座错落环绕的温馨童话姜饼小屋 + 烟囱暖烟列表（左前屋顶烟囱为圣诞老人爬烟囱送礼物专属舞台）
  const cottageSpecs = [
    { pos: [-10.2, 0.05, -4.4], rotY: 0.68, scale: 1.12, wall: 0xf2c998, roof: 0xb82e3c },
    { pos: [10.6, 0.05, -4.6], rotY: -0.72, scale: 1.08, wall: 0xffd6dc, roof: 0x9b2d42 },
    { pos: [0.4, 0.10, -13.2], rotY: 0.02, scale: 1.16, wall: 0xe8b57c, roof: 0x1f6246 },
  ];

  const chimneyTips = [];
  cottageSpecs.forEach((spec) => {
    const { house, chimneyOffset } = createCozyCottage(spec.wall, spec.roof, mats);
    house.position.set(...spec.pos);
    house.rotation.y = spec.rotY;
    house.scale.setScalar(spec.scale);
    villageGroup.add(house);

    // 换算烟囱口世界坐标
    const worldTip = chimneyOffset.clone().multiplyScalar(spec.scale).applyAxisAngle(new THREE.Vector3(0, 1, 0), spec.rotY).add(house.position);
    chimneyTips.push(worldTip);

    // 小屋门前柔和暖黄微光池（低消耗单点光）
    const hLight = new THREE.PointLight(0xffb454, 4.2, 9.5, 1.5);
    const frontOff = new THREE.Vector3(0, 1.4, 2.3).applyAxisAngle(new THREE.Vector3(0, 1, 0), spec.rotY);
    hLight.position.copy(house.position).add(frontOff);
    villageGroup.add(hLight);
  });

  // 烟囱袅袅升起的卡通小白烟球（每根烟囱 6 朵软绵绵白烟循环飘起）
  const smokeGeo = new THREE.SphereGeometry(0.20, 10, 8);
  const smokePuffs = [];
  chimneyTips.forEach((tip, ci) => {
    for (let i = 0; i < 6; i++) {
      const smMat = new THREE.MeshBasicMaterial({
        color: 0xfff4ea,
        transparent: true,
        opacity: 0.45,
        depthWrite: false,
      });
      const puff = new THREE.Mesh(smokeGeo, smMat);
      villageGroup.add(puff);
      smokePuffs.push({
        mesh: puff,
        mat: smMat,
        origin: tip.clone(),
        phase: i / 6 + ci * 0.27,
      });
    }
  });

  // 2. 广场 4 盏维多利亚街灯之间的悬链暖黄集市彩灯串（温馨环抱广场！）
  const lampRadius = 8.9;
  const lampAngles = [0.68, 2.38, 3.88, 5.48];
  const lampTops = lampAngles.map((a) => new THREE.Vector3(Math.cos(a) * lampRadius, 4.78, Math.sin(a) * lampRadius));

  const cordMat = new THREE.MeshBasicMaterial({ color: 0x1a2234 });
  const festoonBulbGeo = new THREE.SphereGeometry(0.068, 8, 8);
  const festoonColors = [
    new THREE.Color(0xffc966),
    new THREE.Color(0xffb04a),
    new THREE.Color(0xffe09a),
    new THREE.Color(0xff5268),
    new THREE.Color(0x3ce07c),
  ];
  const festoonPositions = [];
  const festoonCols = [];

  for (let i = 0; i < lampTops.length; i++) {
    const p0 = lampTops[i];
    const p1 = lampTops[(i + 1) % lampTops.length];
    const mid = p0.clone().add(p1).multiplyScalar(0.5);
    // 向外略微拉弧避开树冠，同时优雅下垂形成圣诞集市悬链弧
    mid.normalize().multiplyScalar(lampRadius * 0.96);
    mid.y = 3.55;

    const curve = new THREE.QuadraticBezierCurve3(p0, mid, p1);
    const tube = new THREE.Mesh(new THREE.TubeGeometry(curve, 26, 0.012, 5, false), cordMat);
    villageGroup.add(tube);

    const bulbSteps = 16;
    for (let b = 1; b < bulbSteps; b++) {
      const pt = curve.getPoint(b / bulbSteps);
      pt.y -= 0.06;
      festoonPositions.push(pt);
      festoonCols.push(festoonColors[(i * 7 + b) % festoonColors.length]);
    }
  }

  const festoonMat = new THREE.MeshBasicMaterial({ color: 0xffffff });
  const festoonMesh = new THREE.InstancedMesh(festoonBulbGeo, festoonMat, festoonPositions.length);
  const dummy = new THREE.Object3D();
  festoonPositions.forEach((pt, idx) => {
    dummy.position.copy(pt);
    dummy.scale.setScalar(1.0);
    dummy.updateMatrix();
    festoonMesh.setMatrixAt(idx, dummy.matrix);
    festoonMesh.setColorAt(idx, festoonCols[idx]);
  });
  festoonMesh.instanceMatrix.needsUpdate = true;
  festoonMesh.instanceColor.needsUpdate = true;
  villageGroup.add(festoonMesh);

  // 3. 广场树池边 12 盏暖橘色童话小灯桩（让树底雪地和凯蒂猫周围泛着温柔暖光！）
  const bollardCount = 12;
  const bollardPostGeo = new THREE.CylinderGeometry(0.045, 0.065, 0.42, 8);
  const bollardCapGeo = new THREE.ConeGeometry(0.11, 0.12, 8);
  const bollardGlassGeo = new THREE.SphereGeometry(0.082, 10, 8);
  const bollardGlowMat = new THREE.MeshBasicMaterial({ color: 0xffcf78 });

  for (let i = 0; i < bollardCount; i++) {
    const a = (i / bollardCount) * Math.PI * 2 + 0.25;
    const r = 4.65;
    const bGroup = new THREE.Group();
    bGroup.position.set(Math.cos(a) * r, 0.02, Math.sin(a) * r);
    const post = new THREE.Mesh(bollardPostGeo, mats.wood);
    post.position.y = 0.21;
    const glass = new THREE.Mesh(bollardGlassGeo, bollardGlowMat);
    glass.position.y = 0.46;
    const cap = new THREE.Mesh(bollardCapGeo, mats.berryRed);
    cap.position.y = 0.56;
    bGroup.add(post, glass, cap);
    villageGroup.add(bGroup);
  }

  // 4. 8 根红白螺旋巨型卡通拐杖糖（歪着头插在雪地广场两侧，童趣满满！）
  const candyTex = createCandyCaneTexture();
  const candyMat = new THREE.MeshStandardMaterial({
    map: candyTex,
    roughness: 0.34,
    metalness: 0.06,
    emissive: 0x36181c,
    emissiveIntensity: 0.28,
  });

  const caneSpecs = [
    { pos: [-5.3, 0, 4.4], rotY: 0.5, tilt: 0.16, s: 1.05 },
    { pos: [5.4, 0, 4.2], rotY: 2.6, tilt: -0.14, s: 1.02 },
    { pos: [-6.4, 0, -1.8], rotY: 1.1, tilt: 0.12, s: 0.96 },
    { pos: [6.5, 0, -2.0], rotY: -1.2, tilt: -0.15, s: 0.98 },
    { pos: [-4.6, 0, -6.2], rotY: 0.2, tilt: 0.14, s: 0.92 },
    { pos: [4.8, 0, -6.0], rotY: 2.9, tilt: -0.12, s: 0.94 },
  ];
  caneSpecs.forEach((c) => {
    const cane = createCandyCane(candyMat);
    cane.position.set(...c.pos);
    cane.rotation.set(0, c.rotY, c.tilt);
    cane.scale.setScalar(c.s);
    villageGroup.add(cane);
  });

  // 5. 卡通迷你圣诞雪橇 & 红鼻子萌系驯鹿鲁道夫（摆在树前右侧温暖雪地上！）
  const sleighRig = createSleighAndReindeer(mats);
  sleighRig.group.position.set(4.95, 0.05, 1.55);
  sleighRig.group.rotation.y = -2.28;
  sleighRig.group.scale.setScalar(0.88);
  villageGroup.add(sleighRig.group);

  // 5.5 雪橇旁雪地里掉落的一封浪漫火漆信封（摆在驯鹿鲁道夫右前方明亮雪地上，点击可打开阅读与自定义文字/照片/视频）
  const envGroup = new THREE.Group();
  envGroup.position.set(4.15, 0.13, 3.45);
  envGroup.rotation.set(-0.14, 0.36, 0.04);
  envGroup.scale.setScalar(1.22);

  const envCanvas = document.createElement('canvas');
  envCanvas.width = 256;
  envCanvas.height = 176;
  const ectx = envCanvas.getContext('2d');
  const eg = ectx.createLinearGradient(0, 0, 256, 176);
  eg.addColorStop(0, '#fffaf2');
  eg.addColorStop(1, '#fae3cf');
  ectx.fillStyle = eg;
  ectx.fillRect(0, 0, 256, 176);
  ectx.strokeStyle = '#d99b56';
  ectx.lineWidth = 6;
  ectx.strokeRect(8, 8, 240, 160);
  // 信封折痕三角形
  ectx.strokeStyle = 'rgba(205, 128, 92, 0.62)';
  ectx.lineWidth = 3.5;
  ectx.beginPath();
  ectx.moveTo(10, 12);
  ectx.lineTo(128, 102);
  ectx.lineTo(246, 12);
  ectx.moveTo(10, 164);
  ectx.lineTo(96, 94);
  ectx.moveTo(246, 164);
  ectx.lineTo(160, 94);
  ectx.stroke();
  // 中心浪漫红心火漆印（纯矢量绘制，跨系统一致）
  ectx.fillStyle = '#d61c36';
  ectx.beginPath();
  ectx.arc(128, 96, 24, 0, Math.PI * 2);
  ectx.fill();
  ectx.strokeStyle = '#ffccd4';
  ectx.lineWidth = 2.5;
  ectx.stroke();
  ectx.fillStyle = '#fff3f5';
  ectx.beginPath();
  ectx.moveTo(128, 108);
  ectx.bezierCurveTo(114, 98, 113, 86, 121, 84);
  ectx.bezierCurveTo(125, 83, 127, 86, 128, 89);
  ectx.bezierCurveTo(129, 86, 131, 83, 135, 84);
  ectx.bezierCurveTo(143, 86, 142, 98, 128, 108);
  ectx.fill();
  const envTex = new THREE.CanvasTexture(envCanvas);
  envTex.colorSpace = THREE.SRGBColorSpace;

  const envMat = new THREE.MeshStandardMaterial({
    map: envTex,
    roughness: 0.42,
    emissiveMap: envTex,
    emissive: new THREE.Color(0xffe6d2),
    emissiveIntensity: 0.52,
  });
  const envBody = new THREE.Mesh(new THREE.BoxGeometry(0.68, 0.05, 0.46), [
    mats.snowCream, mats.snowCream, envMat, mats.snowCream, mats.snowCream, mats.snowCream,
  ]);
  const envLight = new THREE.PointLight(0xff9cb4, 1.85, 4.4, 1.5);
  envLight.position.set(0, 0.48, 0);

  // 漂浮在信封上方的柔光矢量情书徽章（避免不同系统 emoji 方框差异）
  const envSpriteCanvas = document.createElement('canvas');
  envSpriteCanvas.width = 128;
  envSpriteCanvas.height = 128;
  const esctx = envSpriteCanvas.getContext('2d');
  const esg = esctx.createRadialGradient(64, 64, 8, 64, 64, 58);
  esg.addColorStop(0, 'rgba(255, 226, 236, 0.96)');
  esg.addColorStop(0.62, 'rgba(255, 126, 166, 0.48)');
  esg.addColorStop(1, 'rgba(255, 126, 166, 0.0)');
  esctx.fillStyle = esg;
  esctx.beginPath();
  esctx.arc(64, 64, 58, 0, Math.PI * 2);
  esctx.fill();
  // 矢量信封轮廓
  esctx.fillStyle = '#fff9f2';
  esctx.strokeStyle = '#d96b86';
  esctx.lineWidth = 3.5;
  esctx.beginPath();
  esctx.roundRect(30, 42, 68, 46, 8);
  esctx.fill();
  esctx.stroke();
  esctx.beginPath();
  esctx.moveTo(32, 45);
  esctx.lineTo(64, 68);
  esctx.lineTo(96, 45);
  esctx.stroke();
  // 矢量红心火漆
  esctx.fillStyle = '#e02448';
  esctx.beginPath();
  esctx.moveTo(64, 77);
  esctx.bezierCurveTo(54, 69, 53, 60, 59, 58);
  esctx.bezierCurveTo(62, 57, 63.5, 60, 64, 62);
  esctx.bezierCurveTo(64.5, 60, 66, 57, 69, 58);
  esctx.bezierCurveTo(75, 60, 74, 69, 64, 77);
  esctx.fill();
  const envSpriteTex = new THREE.CanvasTexture(envSpriteCanvas);
  envSpriteTex.colorSpace = THREE.SRGBColorSpace;
  const envBadge = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: envSpriteTex, transparent: true, depthWrite: false })
  );
  envBadge.position.set(0, 0.72, 0);
  envBadge.scale.set(0.64, 0.64, 1);

  const envHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 10, 8),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
  );
  envHit.position.set(0, 0.30, 0);
  envHit.userData.isSleighEnvelope = true;
  envBadge.userData.isSleighEnvelope = true;
  envGroup.add(envBody, envLight, envBadge, envHit);
  villageGroup.add(envGroup);

  // 6. 树前左侧覆雪木长椅 + 精致浪漫手账涂鸦纪念相册（替代原热可可杯，可点击翻页、涂鸦与看照片墙）
  const bench = new THREE.Group();
  bench.position.set(-5.35, 0.04, 1.85);
  bench.rotation.y = 1.08;
  const seat = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.09, 0.50), mats.wood);
  seat.position.y = 0.44;
  const back = new THREE.Mesh(new THREE.BoxGeometry(1.55, 0.42, 0.08), mats.wood);
  back.position.set(0, 0.72, -0.22);
  back.rotation.x = -0.15;
  const benchSnow = new THREE.Mesh(new THREE.BoxGeometry(1.58, 0.07, 0.12), mats.snowCream);
  benchSnow.position.set(0, 0.94, -0.24);
  [-0.62, 0.62].forEach((lx) => {
    const leg1 = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.44, 0.46), mats.wood);
    leg1.position.set(lx, 0.22, 0);
    bench.add(leg1);
  });

  // 长椅上的 3D 精装皮面浪漫纪念相册
  const albumGroup = new THREE.Group();
  albumGroup.position.set(0.12, 0.525, 0.02);
  albumGroup.rotation.y = -0.22;

  const albumCanvas = document.createElement('canvas');
  albumCanvas.width = 256;
  albumCanvas.height = 192;
  const actx = albumCanvas.getContext('2d');
  const ag = actx.createLinearGradient(0, 0, 256, 192);
  ag.addColorStop(0, '#a61e3e');
  ag.addColorStop(1, '#75132b');
  actx.fillStyle = ag;
  actx.fillRect(0, 0, 256, 192);
  actx.strokeStyle = '#f5cb68';
  actx.lineWidth = 6;
  actx.strokeRect(12, 12, 232, 168);
  actx.font = 'bold 26px "PingFang SC","Songti SC",serif';
  actx.fillStyle = '#ffeab8';
  actx.textAlign = 'center';
  actx.fillText('浪漫纪念册', 128, 86);
  actx.font = '32px "Apple Color Emoji","Segoe UI Emoji",sans-serif';
  actx.fillText('📖 ✨ 💖', 128, 134);
  const albumCoverTex = new THREE.CanvasTexture(albumCanvas);
  albumCoverTex.colorSpace = THREE.SRGBColorSpace;

  const albumCoverMat = new THREE.MeshStandardMaterial({
    map: albumCoverTex,
    roughness: 0.42,
    metalness: 0.15,
    emissiveMap: albumCoverTex,
    emissive: new THREE.Color(0xffd6b0),
    emissiveIntensity: 0.36,
  });
  const albumSpineMat = new THREE.MeshStandardMaterial({ color: 0x6f1126, roughness: 0.5 });
  const albumBook = new THREE.Mesh(new THREE.BoxGeometry(0.56, 0.085, 0.40), [
    mats.snowCream, albumSpineMat, albumCoverMat, albumSpineMat, mats.snowCream, mats.snowCream,
  ]);
  const bookmark = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.012, 0.16), mats.gold);
  bookmark.position.set(0.08, 0.01, 0.24);
  bookmark.rotation.y = 0.25;

  const albumLight = new THREE.PointLight(0xffcf84, 1.35, 3.6, 1.6);
  albumLight.position.set(0, 0.48, 0);

  const albumSpriteCanvas = document.createElement('canvas');
  albumSpriteCanvas.width = 128;
  albumSpriteCanvas.height = 128;
  const asctx = albumSpriteCanvas.getContext('2d');
  const asg = asctx.createRadialGradient(64, 64, 8, 64, 64, 58);
  asg.addColorStop(0, 'rgba(255, 240, 200, 0.95)');
  asg.addColorStop(0.65, 'rgba(246, 184, 92, 0.42)');
  asg.addColorStop(1, 'rgba(246, 184, 92, 0.0)');
  asctx.fillStyle = asg;
  asctx.beginPath();
  asctx.arc(64, 64, 58, 0, Math.PI * 2);
  asctx.fill();
  asctx.font = '50px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif';
  asctx.textAlign = 'center';
  asctx.textBaseline = 'middle';
  asctx.fillText('📖', 64, 68);
  const albumSpriteTex = new THREE.CanvasTexture(albumSpriteCanvas);
  albumSpriteTex.colorSpace = THREE.SRGBColorSpace;
  const albumBadge = new THREE.Sprite(
    new THREE.SpriteMaterial({ map: albumSpriteTex, transparent: true, depthWrite: false })
  );
  albumBadge.position.set(0, 0.62, 0);
  albumBadge.scale.set(0.56, 0.56, 1);

  const albumHit = new THREE.Mesh(
    new THREE.SphereGeometry(0.62, 10, 8),
    new THREE.MeshBasicMaterial({ transparent: true, opacity: 0.0, depthWrite: false })
  );
  albumHit.position.set(0, 0.26, 0);
  albumHit.userData.isBenchAlbum = true;
  albumBadge.userData.isBenchAlbum = true;
  albumGroup.add(albumBook, bookmark, albumLight, albumBadge, albumHit);

  bench.add(seat, back, benchSnow, albumGroup);
  villageGroup.add(bench);

  scene.add(villageGroup);

  return {
    villageGroup,
    chimneyTips,
    sleighEnvelopeMeshes: [envHit, envBadge],
    benchAlbumMeshes: [albumHit, albumBadge],
    smokePuffs,
    deer: sleighRig.deer,
    festoonMesh,
    update(elapsed) {
      // 卡通烟囱暖白烟袅袅升起、柔和膨胀消散
      for (const s of smokePuffs) {
        const life = (elapsed * 0.22 + s.phase) % 1.0;
        s.mesh.position.set(
          s.origin.x + Math.sin(elapsed * 1.1 + s.phase * 9.0) * 0.24 * life,
          s.origin.y + life * 2.15,
          s.origin.z + Math.cos(elapsed * 0.9 + s.phase * 7.0) * 0.18 * life
        );
        const sc = 0.45 + life * 1.45;
        s.mesh.scale.setScalar(sc);
        s.mat.opacity = Math.sin(life * Math.PI) * 0.42;
      }

      // 红鼻子小驯鹿轻快微微点头晃脑
      if (sleighRig.deer) {
        sleighRig.deer.position.y = Math.sin(elapsed * 2.2) * 0.025;
        sleighRig.deer.rotation.z = Math.sin(elapsed * 1.6) * 0.03;
      }

      // 雪地信封与长椅相册徽章轻柔浮动发光
      envBadge.position.y = 0.68 + Math.sin(elapsed * 2.6) * 0.08;
      envLight.intensity = 1.2 + Math.sin(elapsed * 3.1) * 0.35;
      albumBadge.position.y = 0.62 + Math.sin(elapsed * 2.3 + 1.4) * 0.08;
      albumLight.intensity = 1.15 + Math.sin(elapsed * 2.8 + 1.0) * 0.30;
    },
  };
}
