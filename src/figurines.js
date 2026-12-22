import * as THREE from 'three';
import { getTreeRadiusAtHeight } from './sceneElements.js';

/**
 * 盲盒潮玩级 Q 版圣诞萌宠玩偶工厂（参考三丽鸥 Pop Mart / TOP TOY 植绒盲盒比例与质感）：
 * - 大头圆嘟嘟麻薯脸比例（头身比约 58:42，宽间距低眼位 + 柔雾喷绘粉腮红 + 亮釉双星水润动漫眼）
 * - MeshPhysicalMaterial 植绒天鹅绒哑光毛绒质感（sheen）与亮釉糖果/蝴蝶结/眼眸材质对比
 * - 角色阵容：经典红蝴蝶结凯蒂猫、樱花粉礼服凯蒂猫、软云朵玉桂狗、俏皮弯耳酷洛米、
 *   草莓花朵美乐蒂、软糯贝雷帽布丁狗、圣诞帽泰迪熊、围巾小雪人、糖霜姜饼小人！
 */

/** 生成柔和喷绘渐变粉腮红透明贴图（告别生硬贴片小球，呈现软糯手办喷涂晕染腮红） */
function createAirbrushBlushTexture(hex = '#ff6b9d') {
  const c = document.createElement('canvas');
  c.width = 64;
  c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 4, 32, 32, 30);
  g.addColorStop(0, hex);
  g.addColorStop(0.55, `${hex}99`);
  g.addColorStop(1, `${hex}00`);
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 生成酷洛米额头经典粉色俏皮小骷髅/桃心徽章贴图 */
function createKuromiSkullTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.clearRect(0, 0, 128, 128);
  // 粉色圆润可爱骷髅头
  ctx.fillStyle = '#ff68a8';
  ctx.strokeStyle = '#ffd8ea';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.ellipse(64, 56, 38, 30, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
  // 可爱三瓣小下颌
  ctx.fillStyle = '#ff68a8';
  ctx.beginPath();
  ctx.roundRect(44, 74, 40, 22, 10);
  ctx.fill();
  // 两只圆豆豆黑眼
  ctx.fillStyle = '#24192e';
  ctx.beginPath();
  ctx.ellipse(48, 56, 7, 9, 0, 0, Math.PI * 2);
  ctx.ellipse(80, 56, 7, 9, 0, 0, Math.PI * 2);
  ctx.fill();
  // 中心小鼻点
  ctx.beginPath();
  ctx.arc(64, 68, 3.5, 0, Math.PI * 2);
  ctx.fill();
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 创建软糯麻薯圆脸几何体（下半脸略丰满微嘟，自带盲盒捏脸萌感！） */
function createMochiHeadGeo(radius = 0.39) {
  const pts = [];
  const segs = 20;
  for (let i = 0; i <= segs; i++) {
    const t = i / segs; // 0 = 底部 -> 1 = 头顶
    const phi = t * Math.PI;
    const sinP = Math.sin(phi);
    const cosP = Math.cos(phi);
    // 下半脸颊更圆润饱满，额头柔和微收，呈现地道盲盒 Q 版婴儿肥轮廓
    const cheekPlump = 1.0 + Math.sin(t * Math.PI) * 0.08 + (1.0 - t) * Math.sin(t * Math.PI) * 0.14;
    const r = Math.max(0.004, sinP * radius * cheekPlump);
    const y = -cosP * radius * 0.88;
    pts.push(new THREE.Vector2(r, y));
  }
  const geo = new THREE.LatheGeometry(pts, 28);
  geo.scale(1.16, 1.0, 0.94);
  geo.computeVertexNormals();
  return geo;
}

/** 创建植绒盲盒风软糯材质 */
function makePlushMat(colorHex, emissiveHex, emissiveIntensity = 0.44, sheenHex = 0xfff8f5) {
  return new THREE.MeshPhysicalMaterial({
    color: colorHex,
    emissive: emissiveHex,
    emissiveIntensity,
    roughness: 0.72,
    metalness: 0.02,
    sheen: 0.95,
    sheenRoughness: 0.52,
    sheenColor: new THREE.Color(sheenHex),
  });
}

/** 创建亮釉糖果/蝴蝶结/水灵眼材质 */
function makeGlossyMat(colorHex, emissiveHex = 0x000000, emissiveIntensity = 0.35) {
  return new THREE.MeshPhysicalMaterial({
    color: colorHex,
    emissive: emissiveHex,
    emissiveIntensity,
    roughness: 0.14,
    metalness: 0.06,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
  });
}

function createSharedMaterials() {
  const blushTex = createAirbrushBlushTexture('#ff70a0');
  const skullTex = createKuromiSkullTexture();
  return {
    mochiHeadGeo: createMochiHeadGeo(0.39),
    whitePlush: makePlushMat(0xfffbf8, 0x625a55, 0.46, 0xffffff),
    creamPlush: makePlushMat(0xffeed8, 0x564634, 0.40, 0xfff9ee),
    kittyRed: makeGlossyMat(0xf61f46, 0x6c0a1c, 0.46),
    kittyRedPlush: makePlushMat(0xee2444, 0x620c1c, 0.44, 0xffc6d0),
    sakuraPink: makePlushMat(0xffa4cc, 0x662a46, 0.45, 0xffeef6),
    hotPink: makeGlossyMat(0xff4c8f, 0x6e1638, 0.46),
    skyBlue: makeGlossyMat(0x3cb4ff, 0x165280, 0.48),
    cloudIce: new THREE.MeshPhysicalMaterial({
      color: 0xeaf7ff,
      emissive: 0x6cc2ff,
      emissiveIntensity: 0.38,
      roughness: 0.25,
      transparent: true,
      opacity: 0.88,
      sheen: 0.8,
      sheenColor: new THREE.Color(0xffffff),
    }),
    noseYellow: makeGlossyMat(0xffd23c, 0x725004, 0.46),
    butterYellow: makePlushMat(0xffe47e, 0x665218, 0.45, 0xfff8d8),
    chocoBrown: makePlushMat(0x6e3c22, 0x2a1408, 0.34, 0xb88668),
    kuromiBlack: makePlushMat(0x241d32, 0x181028, 0.36, 0x7a62a8),
    kuromiLavender: makePlushMat(0xc89aff, 0x4c2880, 0.44, 0xf2e4ff),
    eyeBlack: makeGlossyMat(0x120e18, 0x06040a, 0.12),
    eyeHighlight: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    goldTrim: new THREE.MeshStandardMaterial({ color: 0xf9ce58, roughness: 0.20, metalness: 0.88, emissive: 0x5c3c08, emissiveIntensity: 0.40 }),
    gingerBread: makePlushMat(0xd48042, 0x52280c, 0.40, 0xffd2a8),
    caramelBear: makePlushMat(0xce8850, 0x4c2a12, 0.38, 0xffdec2),
    carrotOrange: makeGlossyMat(0xff7a22, 0x662600, 0.46),
    hollyGreen: makePlushMat(0x22c258, 0x0c4a20, 0.40, 0xb8ffd0),
    hatDark: makePlushMat(0x262c44, 0x14182a, 0.30, 0x7080a8),
    whiskerDark: new THREE.MeshBasicMaterial({ color: 0x2a202c }),
    blushDecal: new THREE.MeshBasicMaterial({ map: blushTex, transparent: true, opacity: 0.82, depthWrite: false }),
    kuromiSkull: new THREE.MeshBasicMaterial({ map: skullTex, transparent: true, depthWrite: false }),
  };
}

/** 添加盲盒级亮釉双星水灵动漫大眼（低眼位宽间距，自带微微水光反光 + 可选俏皮小睫毛） */
function addAnimeEyes(parent, mats, xDist, y, z, radius = 0.052, eyeMat = mats.eyeBlack, withLash = false) {
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(radius, 16, 14), eyeMat);
    eye.scale.set(0.92, 1.20, 0.64);
    eye.position.set(side * xDist, y, z);
    parent.add(eye);

    // 右上主大星光高光
    const sp1 = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.38, 10, 8), mats.eyeHighlight);
    sp1.position.set(side * xDist + radius * 0.26, y + radius * 0.38, z + radius * 0.56);
    parent.add(sp1);

    // 左下柔光次高光点（瞬间点亮水汪汪眼眸！）
    const sp2 = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.19, 8, 6), mats.eyeHighlight);
    sp2.position.set(side * xDist - radius * 0.24, y - radius * 0.28, z + radius * 0.56);
    parent.add(sp2);

    if (withLash) {
      const lash = new THREE.Mesh(new THREE.CapsuleGeometry(radius * 0.12, radius * 0.52, 4, 6), mats.eyeBlack);
      lash.position.set(side * (xDist + radius * 0.78), y + radius * 0.62, z + radius * 0.28);
      lash.rotation.z = -side * 0.78;
      parent.add(lash);
    }
  });
}

/** 添加柔雾喷绘渐变粉腮红（贴合麻薯脸颊弧度，软嫩自然不生硬） */
function addRosyCheeks(parent, mats, xDist, y, z, size = 0.15) {
  [-1, 1].forEach((side) => {
    const cheek = new THREE.Mesh(new THREE.PlaneGeometry(size * 1.25, size * 0.85), mats.blushDecal);
    cheek.position.set(side * xDist, y, z);
    cheek.rotation.y = side * 0.36;
    parent.add(cheek);
  });
}

/** 添加小猫/小狗可爱软萌 ω 甜笑嘴 */
function addCuteSmile(parent, mat, y, z, scale = 1.0) {
  [-1, 1].forEach((side) => {
    const arc = new THREE.Mesh(new THREE.TorusGeometry(0.030 * scale, 0.0085 * scale, 6, 12, Math.PI), mat);
    arc.rotation.z = Math.PI;
    arc.position.set(side * 0.026 * scale, y, z);
    parent.add(arc);
  });
}

/** 饱满亮釉蝴蝶结（带双侧丝带小垂尾 + 中心珍珠/金扣） */
function createPlushBow(bowMat, centerMat) {
  const bowGroup = new THREE.Group();
  const loopGeo = new THREE.SphereGeometry(0.105, 16, 12);
  const bowL = new THREE.Mesh(loopGeo, bowMat);
  bowL.scale.set(1.24, 0.94, 0.72);
  bowL.position.set(-0.098, 0, 0);
  bowL.rotation.z = 0.12;
  const bowR = new THREE.Mesh(loopGeo, bowMat);
  bowR.scale.set(1.24, 0.94, 0.72);
  bowR.position.set(0.098, 0, 0);
  bowR.rotation.z = -0.12;
  const bowMid = new THREE.Mesh(new THREE.SphereGeometry(0.064, 12, 10), centerMat || bowMat);
  bowMid.position.set(0, 0, 0.032);
  bowGroup.add(bowL, bowR, bowMid);
  return bowGroup;
}

/** 迷你圣诞发光小星星道具（让玩偶抱在怀里，盲盒仪式感拉满！） */
function createMiniStarProp(mat, scale = 1.0) {
  const g = new THREE.Group();
  const s1 = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), mat);
  s1.scale.set(1.0, 1.0, 0.45);
  const s2 = new THREE.Mesh(new THREE.OctahedronGeometry(0.09, 0), mat);
  s2.scale.set(1.0, 1.0, 0.45);
  s2.rotation.z = Math.PI * 0.25;
  g.add(s1, s2);
  g.scale.setScalar(scale);
  return g;
}

/** 1. 盲盒 Q 版凯蒂猫圣诞玩偶（经典红裙 / 樱花粉礼服两款，麻薯萌脸 + 亮釉大蝴蝶结 + 怀抱迷你星钻/红心） */
function createKittyFigurine(mats, withHook = true, variant = 'red') {
  const isPink = variant === 'pink';
  const bowMat = isPink ? mats.hotPink : mats.kittyRed;
  const dressMat = isPink ? mats.sakuraPink : mats.kittyRedPlush;
  const g = new THREE.Group();
  g.userData.figurineName = isPink ? '樱花粉凯蒂猫' : '圣诞凯蒂猫';

  // 软糯大麻薯白猫头
  const head = new THREE.Mesh(mats.mochiHeadGeo, mats.whitePlush);
  head.position.set(0, 0.48, 0);
  g.add(head);

  // 圆润软萌小猫耳（双层柔粉内耳）
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.145, 16, 12), mats.whitePlush);
    ear.scale.set(0.92, 1.26, 0.72);
    ear.position.set(side * 0.29, 0.74, -0.02);
    ear.rotation.z = -side * 0.34;
    const earIn = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.sakuraPink);
    earIn.scale.set(0.82, 1.12, 0.50);
    earIn.position.set(side * 0.295, 0.73, 0.058);
    earIn.rotation.z = -side * 0.34;
    g.add(ear, earIn);
  });

  // 标志性俏皮歪戴亮釉大蝴蝶结 + 珍珠/金珠点缀
  const bowGroup = createPlushBow(bowMat, isPink ? mats.whitePlush : mats.goldTrim);
  bowGroup.position.set(0.26, 0.73, 0.16);
  bowGroup.rotation.set(0.12, -0.22, -0.34);
  g.add(bowGroup);

  // 低眼位宽间距水灵豆豆眼 + 亮釉鹅黄椭圆鼻 + 柔雾喷绘粉腮红 + 精致六根胡须
  addAnimeEyes(g, mats, 0.185, 0.445, 0.355, 0.048, mats.eyeBlack, isPink);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.038, 12, 10), mats.noseYellow);
  nose.scale.set(1.40, 0.84, 0.72);
  nose.position.set(0, 0.38, 0.382);
  g.add(nose);
  addRosyCheeks(g, mats, 0.275, 0.375, 0.335, 0.165);

  const whiskerGeo = new THREE.CylinderGeometry(0.0085, 0.0085, 0.155, 6);
  whiskerGeo.rotateZ(Math.PI / 2);
  [-1, 1].forEach((side) => {
    [-0.18, 0.0, 0.18].forEach((ang, wi) => {
      const w = new THREE.Mesh(whiskerGeo, mats.whiskerDark);
      w.position.set(side * 0.44, 0.44 - wi * 0.052, 0.18);
      w.rotation.z = side * ang;
      w.rotation.y = -side * 0.35;
      g.add(w);
    });
  });

  // 娇小圆润圣诞白绒边斗篷裙 + 胸前小金铃铛 + 怀抱发光星星/爱心
  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.38, 22), dressMat);
  dress.position.set(0, 0.04, 0);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.16, 0.048, 10, 22), mats.whitePlush);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.19, 0);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.048, 10, 24), mats.whitePlush);
  hem.rotation.x = Math.PI / 2;
  hem.position.set(0, -0.14, 0);
  const chestBell = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), mats.goldTrim);
  chestBell.position.set(0, 0.135, 0.195);
  const prop = createMiniStarProp(isPink ? mats.hotPink : mats.goldTrim, 0.95);
  prop.position.set(0, 0.02, 0.25);
  g.add(dress, collar, hem, chestBell, prop);

  // 肉嘟嘟短萌小白手与坐姿圆脚丫
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), mats.whitePlush);
    arm.scale.set(1.15, 0.85, 0.92);
    arm.position.set(side * 0.20, 0.05, 0.17);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.086, 12, 10), mats.whitePlush);
    foot.scale.set(0.95, 0.72, 1.24);
    foot.position.set(side * 0.125, -0.195, 0.10);
    g.add(arm, foot);
  });

  if (withHook) addGoldenHook(g, mats, 0.92);
  return g;
}

/** 2. 软云朵玉桂狗盲盒玩偶（流线微翘大长垂耳 + 天蓝亮釉梦幻大眼 + 甜笑嘴 + 小云朵托底 + 红绒圣诞披肩） */
function createCinnamonPuppyFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '雪夜玉桂狗';

  const head = new THREE.Mesh(mats.mochiHeadGeo, mats.whitePlush);
  head.scale.set(0.98, 0.98, 1.0);
  head.position.set(0, 0.47, 0);
  g.add(head);

  // 标志性如云朵般飘逸微翘的曲面长垂耳（CatmullRomCurve3 软雕塑造型）
  [-1, 1].forEach((side) => {
    const earCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.34, 0.50, -0.02),
      new THREE.Vector3(side * 0.56, 0.42, 0.02),
      new THREE.Vector3(side * 0.74, 0.28, 0.06),
      new THREE.Vector3(side * 0.86, 0.33, 0.08),
    ]);
    const earGeo = new THREE.TubeGeometry(earCurve, 16, 0.13, 12, false);
    const ep = earGeo.attributes.position;
    for (let i = 0; i < ep.count; i++) {
      ep.setZ(i, ep.getZ(i) * 0.58);
    }
    earGeo.computeVertexNormals();
    const ear = new THREE.Mesh(earGeo, mats.whitePlush);
    const earEnd = new THREE.Mesh(new THREE.SphereGeometry(0.125, 12, 10), mats.whitePlush);
    earEnd.scale.set(1.1, 0.92, 0.58);
    earEnd.position.set(side * 0.86, 0.33, 0.08);
    g.add(ear, earEnd);
  });

  // 天蓝色水灵亮釉大眼 + 柔雾粉腮红 + 可爱天蓝 ω 笑嘴
  addAnimeEyes(g, mats, 0.165, 0.445, 0.35, 0.056, mats.skyBlue, false);
  addRosyCheeks(g, mats, 0.265, 0.37, 0.33, 0.175);
  addCuteSmile(g, mats.skyBlue, 0.38, 0.375, 1.12);

  // 歪戴小圣诞帽
  const hat = new THREE.Group();
  hat.position.set(-0.10, 0.77, 0.02);
  hat.rotation.z = 0.28;
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.175, 0.29, 16), mats.kittyRedPlush);
  hatCone.position.y = 0.12;
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.048, 10, 20), mats.whitePlush);
  hatBrim.rotation.x = Math.PI / 2;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.066, 12, 10), mats.whitePlush);
  pom.position.set(0.04, 0.27, 0);
  hat.add(hatCone, hatBrim, pom);
  g.add(hat);

  // 娇小圆滚滚小白身子 + 圣诞红披肩围巾金铃铛 + 肉桂卷小尾巴 + 脚下梦幻小云朵
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 14), mats.whitePlush);
  body.scale.set(1.04, 1.04, 0.94);
  body.position.set(0, 0.04, 0);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.054, 10, 20), mats.kittyRedPlush);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.185, 0);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), mats.goldTrim);
  bell.position.set(0, 0.145, 0.22);
  const curlyTail = new THREE.Mesh(new THREE.TorusGeometry(0.082, 0.038, 8, 16), mats.whitePlush);
  curlyTail.position.set(0, -0.01, -0.25);
  const starProp = createMiniStarProp(mats.goldTrim, 0.90);
  starProp.position.set(0, 0.03, 0.25);
  g.add(body, scarf, bell, curlyTail, starProp);

  [-1, 1].forEach((side) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), mats.whitePlush);
    paw.position.set(side * 0.19, 0.06, 0.17);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), mats.whitePlush);
    foot.position.set(side * 0.115, -0.19, 0.10);
    g.add(paw, foot);
  });

  if (!withHook) {
    // 地面玉桂狗脚下垫一朵半透明星光软云朵，盲盒质感拉满！
    [-0.18, 0, 0.18].forEach((cx, ci) => {
      const puff = new THREE.Mesh(new THREE.SphereGeometry(ci === 1 ? 0.20 : 0.15, 12, 10), mats.cloudIce);
      puff.scale.set(1.25, 0.52, 1.15);
      puff.position.set(cx, -0.22, 0.02);
      g.add(puff);
    });
  }

  if (withHook) addGoldenHook(g, mats, 1.00);
  return g;
}

/** 3. 草莓美乐蒂盲盒玩偶（圆软粉绒兜帽 + 左直右折柔和弯耳 + 立体五瓣樱花 + 怀抱亮釉红心） */
function createPinkBunnyFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '草莓美乐蒂';

  const hood = new THREE.Mesh(mats.mochiHeadGeo, mats.sakuraPink);
  hood.scale.set(1.02, 1.04, 1.04);
  hood.position.set(0, 0.47, -0.02);
  g.add(hood);

  // 露出的奶白软糯圆脸
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.30, 18, 16), mats.whitePlush);
  face.scale.set(1.10, 0.90, 0.72);
  face.position.set(0, 0.44, 0.17);
  g.add(face);

  // 左直右折柔和弯曲软兔耳（TubeGeometry 自然垂弯）
  const leftEarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(-0.15, 0.76, -0.02),
    new THREE.Vector3(-0.19, 0.96, -0.01),
    new THREE.Vector3(-0.17, 1.12, 0.02),
  ]);
  const leftEar = new THREE.Mesh(new THREE.TubeGeometry(leftEarCurve, 12, 0.092, 10, false), mats.sakuraPink);
  const leftTip = new THREE.Mesh(new THREE.SphereGeometry(0.092, 10, 8), mats.sakuraPink);
  leftTip.position.set(-0.17, 1.12, 0.02);

  const rightEarCurve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0.16, 0.76, -0.02),
    new THREE.Vector3(0.25, 0.92, 0.03),
    new THREE.Vector3(0.36, 0.80, 0.10),
  ]);
  const rightEar = new THREE.Mesh(new THREE.TubeGeometry(rightEarCurve, 12, 0.090, 10, false), mats.sakuraPink);
  const rightTip = new THREE.Mesh(new THREE.SphereGeometry(0.090, 10, 8), mats.sakuraPink);
  rightTip.position.set(0.36, 0.80, 0.10);
  g.add(leftEar, leftTip, rightEar, rightTip);

  // 兜帽旁可爱五瓣立体小白花 + 亮黄花蕊
  const flowerGroup = new THREE.Group();
  flowerGroup.position.set(-0.28, 0.67, 0.22);
  for (let p = 0; p < 5; p++) {
    const a = (p / 5) * Math.PI * 2;
    const petal = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), mats.whitePlush);
    petal.position.set(Math.cos(a) * 0.052, Math.sin(a) * 0.052, 0);
    flowerGroup.add(petal);
  }
  const flowerCore = new THREE.Mesh(new THREE.SphereGeometry(0.040, 8, 8), mats.noseYellow);
  flowerCore.position.z = 0.028;
  flowerGroup.add(flowerCore);
  g.add(flowerGroup);

  addAnimeEyes(g, mats, 0.135, 0.45, 0.36, 0.046, mats.eyeBlack, true);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.030, 10, 8), mats.noseYellow);
  nose.scale.set(1.25, 0.82, 0.75);
  nose.position.set(0, 0.39, 0.382);
  g.add(nose);
  addRosyCheeks(g, mats, 0.215, 0.38, 0.35, 0.15);

  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.285, 0.38, 20), mats.sakuraPink);
  dress.position.set(0, 0.04, 0);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.045, 10, 20), mats.whitePlush);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.19, 0);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.275, 0.045, 10, 22), mats.whitePlush);
  hem.rotation.x = Math.PI / 2;
  hem.position.set(0, -0.14, 0);

  // 怀抱一颗饱满亮釉红桃心
  const heartL = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), mats.hotPink);
  heartL.position.set(-0.032, 0.06, 0.235);
  const heartR = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), mats.hotPink);
  heartR.position.set(0.032, 0.06, 0.235);
  const heartB = new THREE.Mesh(new THREE.ConeGeometry(0.068, 0.095, 10), mats.hotPink);
  heartB.rotation.x = Math.PI;
  heartB.position.set(0, 0.005, 0.235);
  g.add(dress, collar, hem, heartL, heartR, heartB);

  [-1, 1].forEach((side) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.080, 10, 8), mats.whitePlush);
    paw.position.set(side * 0.17, 0.06, 0.20);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), mats.whitePlush);
    foot.position.set(side * 0.115, -0.195, 0.09);
    g.add(paw, foot);
  });

  if (withHook) addGoldenHook(g, mats, 1.12);
  return g;
}

/** 4. 俏皮甜酷库洛米盲盒玩偶（自然外弯双小丑耳 + 粉红软球 + 经典粉色骷髅徽章 + 蕾丝尖角领 + 甜酷小睫毛） */
function createKuromiFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '圣诞酷洛米';

  const hood = new THREE.Mesh(mats.mochiHeadGeo, mats.kuromiBlack);
  hood.scale.set(1.02, 1.03, 1.04);
  hood.position.set(0, 0.47, -0.02);
  g.add(hood);

  const face = new THREE.Mesh(new THREE.SphereGeometry(0.30, 18, 16), mats.whitePlush);
  face.scale.set(1.12, 0.88, 0.74);
  face.position.set(0, 0.43, 0.175);
  g.add(face);

  // 标志性外弯优雅俏皮小丑帽耳（CatmullRomCurve3 渐细弯耳 + 亮釉粉毛球）
  [-1, 1].forEach((side) => {
    const earCurve = new THREE.CatmullRomCurve3([
      new THREE.Vector3(side * 0.16, 0.74, -0.02),
      new THREE.Vector3(side * 0.30, 0.94, 0.01),
      new THREE.Vector3(side * 0.44, 1.04, 0.05),
    ]);
    const earGeo = new THREE.TubeGeometry(earCurve, 14, 0.11, 10, false);
    const ep = earGeo.attributes.position;
    for (let i = 0; i < ep.count; i++) {
      const y = ep.getY(i);
      const t = THREE.MathUtils.clamp((y - 0.74) / 0.32, 0, 1);
      const taper = 1.0 - t * 0.56;
      const cx = THREE.MathUtils.lerp(side * 0.16, side * 0.44, t);
      ep.setX(i, cx + (ep.getX(i) - cx) * taper);
      ep.setZ(i, ep.getZ(i) * taper);
    }
    earGeo.computeVertexNormals();
    const jesterEar = new THREE.Mesh(earGeo, mats.kuromiBlack);
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.072, 12, 10), mats.hotPink);
    pom.position.set(side * 0.46, 1.06, 0.06);
    g.add(jesterEar, pom);
  });

  // 额头经典粉色俏皮小骷髅贴花徽章
  const skullBadge = new THREE.Mesh(new THREE.PlaneGeometry(0.20, 0.20), mats.kuromiSkull);
  skullBadge.position.set(0, 0.69, 0.355);
  skullBadge.rotation.x = -0.22;
  g.add(skullBadge);

  // 甜酷微扬小睫毛大眼 + 粉色豆豆鼻 + 柔雾腮红 + 俏皮甜笑
  addAnimeEyes(g, mats, 0.14, 0.44, 0.365, 0.048, mats.eyeBlack, true);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 10, 8), mats.hotPink);
  nose.scale.set(1.22, 0.85, 0.75);
  nose.position.set(0, 0.385, 0.388);
  g.add(nose);
  addRosyCheeks(g, mats, 0.22, 0.375, 0.352, 0.145);
  addCuteSmile(g, mats.kuromiBlack, 0.345, 0.378, 0.98);

  // 薰衣草紫圣诞蓬蓬裙 + 白绒小丑荷叶领 + 亮粉大蝴蝶结 + 小恶魔尖尾
  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.285, 0.38, 20), mats.kuromiLavender);
  dress.position.set(0, 0.04, 0);
  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.045, 10, 20), mats.whitePlush);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.19, 0);
  // 领口三颗粉红小圆球点缀
  [-0.14, 0, 0.14].forEach((px) => {
    const pBall = new THREE.Mesh(new THREE.SphereGeometry(0.036, 8, 8), mats.hotPink);
    pBall.position.set(px, 0.16, 0.19 + (px === 0 ? 0.03 : -0.02));
    g.add(pBall);
  });
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.044, 10, 22), mats.kuromiBlack);
  hem.rotation.x = Math.PI / 2;
  hem.position.set(0, -0.14, 0);
  const tail = new THREE.Mesh(new THREE.ConeGeometry(0.048, 0.19, 8), mats.kuromiBlack);
  tail.rotation.x = -Math.PI * 0.42;
  tail.position.set(0, -0.04, -0.28);
  g.add(dress, collar, hem, tail);

  [-1, 1].forEach((side) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), mats.whitePlush);
    paw.position.set(side * 0.22, 0.06, 0.14);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.084, 10, 8), mats.whitePlush);
    foot.position.set(side * 0.115, -0.195, 0.09);
    g.add(paw, foot);
  });

  if (withHook) addGoldenHook(g, mats, 1.06);
  return g;
}

/** 5. 软糯布丁狗盲盒玩偶（圆滚滚奶油布丁麻薯脸 + 歪戴巧克力贝雷帽 + 软垂耳 + 圣诞红围巾与金星星） */
function createPompomFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '圣诞布丁狗';

  const head = new THREE.Mesh(mats.mochiHeadGeo, mats.butterYellow);
  head.scale.set(1.02, 0.98, 1.02);
  head.position.set(0, 0.46, 0);
  g.add(head);

  // 软绵绵胖垂耳
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.148, 14, 12), mats.butterYellow);
    ear.scale.set(0.76, 1.62, 0.65);
    ear.position.set(side * 0.42, 0.38, 0.0);
    ear.rotation.z = side * 0.34;
    g.add(ear);
  });

  // 经典微歪巧克力贝雷帽（带小蒂与亮绿冬青叶红浆果）
  const beretGroup = new THREE.Group();
  beretGroup.position.set(0.02, 0.80, 0);
  beretGroup.rotation.z = -0.08;
  const beret = new THREE.Mesh(new THREE.SphereGeometry(0.23, 18, 12), mats.chocoBrown);
  beret.scale.set(1.18, 0.42, 1.12);
  const stem = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.026, 0.11, 8), mats.chocoBrown);
  stem.position.set(0, 0.10, 0);
  const hollyLeaf = new THREE.Mesh(new THREE.SphereGeometry(0.056, 8, 8), mats.hollyGreen);
  hollyLeaf.scale.set(1.3, 0.55, 0.8);
  hollyLeaf.position.set(0.13, 0.05, 0.12);
  const hollyBerry = new THREE.Mesh(new THREE.SphereGeometry(0.040, 8, 8), mats.kittyRed);
  hollyBerry.position.set(0.17, 0.06, 0.15);
  beretGroup.add(beret, stem, hollyLeaf, hollyBerry);
  g.add(beretGroup);

  addAnimeEyes(g, mats, 0.16, 0.45, 0.36, 0.046, mats.chocoBrown, false);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), mats.chocoBrown);
  nose.scale.set(1.24, 0.84, 0.72);
  nose.position.set(0, 0.395, 0.39);
  g.add(nose);
  addCuteSmile(g, mats.chocoBrown, 0.35, 0.385, 1.12);
  addRosyCheeks(g, mats, 0.25, 0.37, 0.34, 0.16);

  // 圆胖胖布丁小肚腩 + 圣诞红围巾金铃铛 + 怀抱发光小金星
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.275, 18, 14), mats.butterYellow);
  body.scale.set(1.08, 1.02, 0.98);
  body.position.set(0, 0.03, 0);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.055, 10, 20), mats.kittyRedPlush);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.19, 0);
  const bell = new THREE.Mesh(new THREE.SphereGeometry(0.048, 10, 8), mats.goldTrim);
  bell.position.set(0, 0.145, 0.24);
  const star = createMiniStarProp(mats.goldTrim, 0.90);
  star.position.set(0, 0.02, 0.275);
  g.add(body, scarf, bell, star);

  [-1, 1].forEach((side) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), mats.butterYellow);
    paw.position.set(side * 0.22, 0.06, 0.18);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.090, 10, 8), mats.butterYellow);
    foot.position.set(side * 0.13, -0.205, 0.10);
    g.add(paw, foot);
  });

  if (withHook) addGoldenHook(g, mats, 0.98);
  return g;
}

/** 6. 萌系糖霜姜饼小人（麻薯饼干圆脸 + 奶油波浪糖霜 + 红绿亮釉糖果扣） */
function createGingerbreadFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '萌系姜饼小人';

  const head = new THREE.Mesh(mats.mochiHeadGeo, mats.gingerBread);
  head.scale.set(0.92, 0.90, 0.74);
  head.position.set(0, 0.46, 0);
  g.add(head);

  for (let i = -2; i <= 2; i++) {
    const icing = new THREE.Mesh(new THREE.SphereGeometry(0.052, 10, 8), mats.whitePlush);
    icing.position.set(i * 0.085, 0.71 - Math.abs(i) * 0.026, 0.12);
    g.add(icing);
  }

  addAnimeEyes(g, mats, 0.135, 0.47, 0.26, 0.044);
  addRosyCheeks(g, mats, 0.215, 0.39, 0.245, 0.145);

  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.072, 0.017, 8, 16, Math.PI), mats.whitePlush);
  smile.rotation.z = Math.PI;
  smile.position.set(0, 0.405, 0.268);
  g.add(smile);

  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.21, 0.22, 10, 14), mats.gingerBread);
  body.scale.set(1.06, 1.0, 0.68);
  body.position.set(0, 0.04, 0);
  g.add(body);

  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.14, 8, 10), mats.gingerBread);
    arm.position.set(side * 0.27, 0.11, 0);
    arm.rotation.z = side * 1.15;
    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.084, 0.12, 8, 10), mats.gingerBread);
    leg.position.set(side * 0.115, -0.20, 0);
    g.add(arm, leg);
  });

  const bowTie = createPlushBow(mats.kittyRed, mats.goldTrim);
  bowTie.scale.setScalar(0.68);
  bowTie.position.set(0, 0.22, 0.16);
  const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), mats.kittyRed);
  btn1.position.set(0, 0.08, 0.16);
  const btn2 = new THREE.Mesh(new THREE.SphereGeometry(0.046, 10, 8), mats.hollyGreen);
  btn2.position.set(0, -0.04, 0.16);
  g.add(bowTie, btn1, btn2);

  if (withHook) addGoldenHook(g, mats, 0.84);
  return g;
}

/** 7. 盲盒微笑小雪人（圆糯双雪球 + 亮釉胡萝卜鼻 + 红绒围巾手套 + 歪戴冬青礼帽） */
function createSnowmanFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '微笑小雪人';

  const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.30, 18, 16), mats.whitePlush);
  bottom.position.set(0, 0.01, 0);
  const head = new THREE.Mesh(mats.mochiHeadGeo, mats.whitePlush);
  head.scale.set(0.76, 0.78, 0.82);
  head.position.set(0, 0.45, 0);
  g.add(bottom, head);

  addAnimeEyes(g, mats, 0.115, 0.47, 0.275, 0.040);
  addRosyCheeks(g, mats, 0.185, 0.41, 0.26, 0.135);

  const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.040, 0.165, 10), mats.carrotOrange);
  carrot.rotation.x = Math.PI / 2;
  carrot.position.set(0, 0.425, 0.34);
  g.add(carrot);

  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.054, 10, 20), mats.kittyRedPlush);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.225, 0);
  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.23, 0.044), mats.kittyRedPlush);
  scarfTail.position.set(0.15, 0.10, 0.19);
  scarfTail.rotation.z = 0.22;
  g.add(scarf, scarfTail);

  [-1, 1].forEach((side) => {
    const mitten = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 8), mats.kittyRedPlush);
    mitten.position.set(side * 0.29, 0.08, 0.10);
    g.add(mitten);
  });

  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.70, 0);
  hatGroup.rotation.z = -0.14;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.23, 0.23, 0.040, 16), mats.hatDark);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.145, 0.155, 0.23, 16), mats.hatDark);
  crown.position.y = 0.125;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.158, 0.160, 0.058, 16), mats.kittyRed);
  band.position.y = 0.055;
  const berry = new THREE.Mesh(new THREE.SphereGeometry(0.038, 8, 8), mats.kittyRed);
  berry.position.set(0.135, 0.065, 0.095);
  hatGroup.add(brim, crown, band, berry);
  g.add(hatGroup);

  if (withHook) addGoldenHook(g, mats, 0.98);
  return g;
}

/** 8. 植绒圣诞帽泰迪小熊（焦糖绒毛麻薯脸 + 奶油吻部甜笑 + 圣诞红帽绿围巾 + 迷你星钻） */
function createSantaBearFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '圣诞帽小熊';

  const head = new THREE.Mesh(mats.mochiHeadGeo, mats.caramelBear);
  head.scale.set(0.96, 0.96, 0.98);
  head.position.set(0, 0.46, 0);
  g.add(head);

  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.128, 14, 10), mats.caramelBear);
    ear.position.set(side * 0.28, 0.73, -0.02);
    const inner = new THREE.Mesh(new THREE.SphereGeometry(0.075, 10, 8), mats.creamPlush);
    inner.position.set(side * 0.28, 0.73, 0.062);
    g.add(ear, inner);
  });

  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.13, 14, 12), mats.creamPlush);
  muzzle.scale.set(1.24, 0.90, 0.82);
  muzzle.position.set(0, 0.39, 0.305);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.044, 10, 8), mats.eyeBlack);
  nose.scale.set(1.24, 0.84, 0.78);
  nose.position.set(0, 0.43, 0.395);
  g.add(muzzle, nose);
  addCuteSmile(g, mats.chocoBrown, 0.365, 0.395, 1.0);

  addAnimeEyes(g, mats, 0.148, 0.49, 0.33, 0.048);
  addRosyCheeks(g, mats, 0.245, 0.395, 0.32, 0.155);

  const hat = new THREE.Group();
  hat.position.set(0.06, 0.77, 0);
  hat.rotation.z = -0.22;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.18, 0.30, 14), mats.kittyRedPlush);
  cone.position.y = 0.12;
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.046, 10, 18), mats.whitePlush);
  brim.rotation.x = Math.PI / 2;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.064, 10, 10), mats.whitePlush);
  pom.position.set(0, 0.285, 0);
  hat.add(cone, brim, pom);
  g.add(hat);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.255, 16, 14), mats.caramelBear);
  body.scale.set(1.04, 1.06, 0.94);
  body.position.set(0, 0.03, 0);
  const bellyPatch = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), mats.creamPlush);
  bellyPatch.scale.set(0.95, 1.05, 0.55);
  bellyPatch.position.set(0, 0.01, 0.19);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.052, 10, 20), mats.hollyGreen);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.19, 0);
  g.add(body, bellyPatch, scarf);

  [-1, 1].forEach((side) => {
    const paw = new THREE.Mesh(new THREE.SphereGeometry(0.086, 10, 8), mats.caramelBear);
    paw.position.set(side * 0.23, 0.06, 0.13);
    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.088, 10, 8), mats.caramelBear);
    foot.position.set(side * 0.12, -0.20, 0.08);
    g.add(paw, foot);
  });

  if (withHook) addGoldenHook(g, mats, 1.02);
  return g;
}

/** 摆件顶部金色挂环 */
function addGoldenHook(group, mats, yTop) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.062, 0.015, 8, 16), mats.goldTrim);
  ring.position.set(0, yTop, 0);
  group.add(ring);
}

/**
 * 将盲盒潮玩级萌系 Kitty 猫与三丽鸥风圣诞玩偶挂载到圣诞树枝与树底前排雪地上
 */
export function buildCuteFigurines(scene, treeGroup) {
  const mats = createSharedMaterials();
  const figurinesGroup = new THREE.Group();
  const animatedFigurines = [];

  const builders = [
    (m, h) => createKittyFigurine(m, h, 'red'),
    createCinnamonPuppyFigurine,
    createKuromiFigurine,
    (m, h) => createKittyFigurine(m, h, 'pink'),
    createPinkBunnyFigurine,
    createPompomFigurine,
    (m, h) => createKittyFigurine(m, h, 'red'),
    createSantaBearFigurine,
    createSnowmanFigurine,
    createGingerbreadFigurine,
  ];

  // 1. 挂在圣诞树外层枝头上的 32 个软萌盲盒立体玩偶
  const hangCount = 32;
  const goldenAngle = 2.3999632;
  for (let i = 0; i < hangCount; i++) {
    const t = (i + 0.35) / hangCount;
    const y = THREE.MathUtils.lerp(1.48, 7.72, t);
    const ang = i * goldenAngle + 0.28;
    const r = getTreeRadiusAtHeight(y) * 1.09;

    const fig = builders[i % builders.length](mats, true);
    const scale = THREE.MathUtils.lerp(0.55, 0.36, t);
    fig.position.set(Math.sin(ang) * r, y, Math.cos(ang) * r);
    fig.lookAt(Math.sin(ang) * (r + 5), y, Math.cos(ang) * (r + 5));
    fig.scale.setScalar(scale);
    fig.userData.isFigurine = true;

    figurinesGroup.add(fig);
    animatedFigurines.push({
      obj: fig,
      baseY: y,
      baseRotZ: fig.rotation.z,
      phase: i * 1.13,
      isGround: false,
    });
  }

  treeGroup.add(figurinesGroup);

  // 2. 树底 360° 四周雪地上迎接大家的 8 个大号盲盒主角玩偶
  const heroSpecs = [
    { builder: (m, h) => createKittyFigurine(m, h, 'red'),  pos: [-2.35, 0.26, 3.25],  look: [-4.5, 0.35, 7.5],   scale: 0.86 },
    { builder: createCinnamonPuppyFigurine,                 pos: [2.35,  0.26, 3.20],  look: [4.5,  0.35, 7.5],   scale: 0.84 },
    { builder: createKuromiFigurine,                        pos: [-1.52, 0.26, 4.16],  look: [-2.8, 0.35, 8.6],   scale: 0.80 },
    { builder: createPompomFigurine,                        pos: [1.52,  0.26, 4.16],  look: [2.8,  0.35, 8.6],   scale: 0.80 },
    { builder: createPinkBunnyFigurine,                     pos: [3.65,  0.26, -0.35], look: [8.0,  0.35, -0.8],  scale: 0.82 },
    { builder: (m, h) => createKittyFigurine(m, h, 'pink'), pos: [1.65,  0.26, -3.55], look: [3.5,  0.35, -8.5],  scale: 0.84 },
    { builder: createSnowmanFigurine,                       pos: [-2.10, 0.25, -3.25], look: [-4.8, 0.35, -7.8],  scale: 0.80 },
    { builder: createSantaBearFigurine,                     pos: [-3.65, 0.25, 0.45],  look: [-8.0, 0.35, 1.2],   scale: 0.82 },
  ];

  const heroGroup = new THREE.Group();
  heroSpecs.forEach((spec, idx) => {
    const hero = spec.builder(mats, false);
    hero.position.set(...spec.pos);
    hero.lookAt(...spec.look);
    hero.scale.setScalar(spec.scale);
    hero.userData.isFigurine = true;
    heroGroup.add(hero);
    animatedFigurines.push({
      obj: hero,
      baseY: spec.pos[1],
      baseRotZ: hero.rotation.z,
      phase: idx * 1.45,
      isGround: true,
    });
  });
  scene.add(heroGroup);

  return { figurinesGroup, heroGroup, animatedFigurines };
}
