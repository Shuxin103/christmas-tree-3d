import * as THREE from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';

/**
 * 圣诞树与雪山之间的「冰面非遗打铁花 + 精细大人/小孩儿观众 + 景区特色火凤凰伴飞」全景模块：
 * - 宽阔晶莹的冬夜冰湖（冰裂纹理、雪岸过渡与实时铁花/凤凰暖金倒影）
 * - 精细冬日观众群：大人（羽绒服绗缝、毛领、围巾、毛线帽/耳罩、手套、手机拍摄/手持花灯）
 *   与小孩儿（熊耳/兔耳连帽棉服、冰糖葫芦/仙女棒/小红灯笼，亲子成双站立欢呼）
 * - 精细非遗打铁花艺人（中式盘扣工装、红腰带、编织竹笠、双手铁水勺+打花木棒）
 * - 电影级 4K 打铁花粒子系统：4800 粒子 + 实时速度拉丝流光尾迹（LineSegments）+ 落冰弹跳裂变火星
 * - 中国景区特色「火凤凰伴飞」：展翅扇动、长尾羽飘舞、拖曳璀璨金红流光羽迹
 */

export const IRON_FLOWER_FREQUENCIES = [
  { id: 'off',      label: '关闭',     min: 999999, max: 999999 },
  { id: 'slow',     label: '悠闲',     min: 6.5,    max: 8.8 },
  { id: 'medium',   label: '经典',     min: 3.2,    max: 4.6 },
  { id: 'fast',     label: '热烈',     min: 1.75,   max: 2.6 },
  { id: 'festival', label: '非遗盛典', min: 0.95,   max: 1.45 },
];

/** 程序化精致面部五官贴图（明亮大眼、红晕脸颊、弯弯笑眼/笑嘴） */
function createCuteFaceTexture(isChild = false) {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = isChild ? '#ffddc6' : '#f8d2b6';
  ctx.fillRect(0, 0, 128, 128);

  // 粉嫩腮红
  ctx.fillStyle = isChild ? 'rgba(255, 118, 146, 0.55)' : 'rgba(244, 134, 144, 0.36)';
  ctx.beginPath();
  ctx.ellipse(38, 76, 12, 7.5, 0, 0, Math.PI * 2);
  ctx.ellipse(90, 76, 12, 7.5, 0, 0, Math.PI * 2);
  ctx.fill();

  // 灵动黑眸 + 白色高光点
  const eyeR = isChild ? 7.2 : 5.6;
  [44, 84].forEach((ex) => {
    ctx.fillStyle = '#231c24';
    ctx.beginPath();
    ctx.ellipse(ex, 62, eyeR * 0.9, eyeR * 1.15, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(ex - 2.2, 58.5, eyeR * 0.34, 0, Math.PI * 2);
    ctx.fill();
  });

  // 细弯眉毛
  ctx.strokeStyle = '#3c2a24';
  ctx.lineWidth = 3.2;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(44, 52, 8, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();
  ctx.beginPath();
  ctx.arc(84, 52, 8, Math.PI * 1.15, Math.PI * 1.85);
  ctx.stroke();

  // 温暖微笑嘴角
  ctx.strokeStyle = '#c85a62';
  ctx.lineWidth = 3.5;
  ctx.beginPath();
  ctx.arc(64, isChild ? 81 : 83, isChild ? 9 : 7.5, Math.PI * 0.14, Math.PI * 0.86);
  ctx.stroke();

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 编织竹笠纹理（给打铁花艺人戴的传统防烫斗笠） */
function createStrawHatTexture() {
  const c = document.createElement('canvas');
  c.width = 128;
  c.height = 128;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#cfa256';
  ctx.fillRect(0, 0, 128, 128);
  for (let y = 0; y < 128; y += 6) {
    ctx.fillStyle = y % 12 === 0 ? 'rgba(130, 86, 30, 0.28)' : 'rgba(255, 232, 170, 0.22)';
    ctx.fillRect(0, y, 128, 3);
  }
  for (let x = 0; x < 128; x += 8) {
    ctx.fillStyle = 'rgba(110, 72, 24, 0.16)';
    ctx.fillRect(x, 0, 2, 128);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

/** 构建中式景区特色发光「火凤凰」（展翅可扇动 + 飘逸长尾羽 + 凤冠） */
function createFirePhoenix() {
  const phoenix = new THREE.Group();

  const goldFeatherMat = new THREE.MeshStandardMaterial({
    color: 0xffb830,
    emissive: 0xff7a12,
    emissiveIntensity: 1.45,
    roughness: 0.25,
    metalness: 0.4,
  });
  const crimsonPlumeMat = new THREE.MeshStandardMaterial({
    color: 0xff3b28,
    emissive: 0xff2a14,
    emissiveIntensity: 1.35,
    roughness: 0.3,
    metalness: 0.25,
  });
  const brightCoreMat = new THREE.MeshBasicMaterial({ color: 0xfff0b2 });

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.42, 16, 12), goldFeatherMat);
  body.scale.set(0.75, 0.68, 2.05);
  phoenix.add(body);

  const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.21, 0.85, 10), goldFeatherMat);
  neck.position.set(0, 0.36, 0.85);
  neck.rotation.x = 0.58;
  phoenix.add(neck);

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.22, 14, 12), brightCoreMat);
  head.position.set(0, 0.68, 1.18);
  head.scale.set(0.85, 0.85, 1.25);
  phoenix.add(head);

  const beak = new THREE.Mesh(new THREE.ConeGeometry(0.08, 0.34, 8), goldFeatherMat);
  beak.rotation.x = Math.PI * 0.5;
  beak.position.set(0, 0.66, 1.46);
  phoenix.add(beak);

  [-0.14, 0, 0.14].forEach((rx, idx) => {
    const crest = new THREE.Mesh(new THREE.ConeGeometry(0.045, 0.52 + (idx === 1 ? 0.14 : 0), 6), crimsonPlumeMat);
    crest.position.set(rx * 0.9, 0.86, 1.02);
    crest.rotation.x = -0.82;
    crest.rotation.z = -rx * 1.4;
    phoenix.add(crest);
  });

  const buildWing = (side) => {
    const wingPivot = new THREE.Group();
    wingPivot.position.set(side * 0.22, 0.12, 0.2);

    const tiers = [
      { len: 2.35, w: 0.68, z: 0.12, y: 0.04, rotY: -side * 0.18, mat: goldFeatherMat },
      { len: 1.95, w: 0.56, z: -0.22, y: -0.02, rotY: -side * 0.32, mat: crimsonPlumeMat },
      { len: 1.45, w: 0.42, z: -0.48, y: -0.06, rotY: -side * 0.48, mat: brightCoreMat },
    ];
    tiers.forEach((t, ti) => {
      const feather = new THREE.Mesh(new THREE.ConeGeometry(t.w * 0.45, t.len, 8), t.mat);
      feather.scale.set(1.0, 1.0, 0.22);
      feather.rotation.z = -side * Math.PI * 0.5;
      feather.rotation.y = t.rotY;
      feather.position.set(side * (t.len * 0.48), t.y, t.z);
      wingPivot.add(feather);

      if (ti < 2) {
        const tip = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.92, 6), ti === 0 ? brightCoreMat : goldFeatherMat);
        tip.scale.set(1, 1, 0.2);
        tip.rotation.z = -side * (Math.PI * 0.44);
        tip.rotation.y = t.rotY - side * 0.18;
        tip.position.set(side * (t.len * 0.88), t.y + 0.08, t.z - 0.12);
        wingPivot.add(tip);
      }
    });
    return wingPivot;
  };

  const leftWing = buildWing(-1);
  const rightWing = buildWing(1);
  phoenix.add(leftWing, rightWing);

  const tailPlumes = [];
  const tailOffsets = [
    { x: 0,     y: 0.08, len: 3.4, mat: goldFeatherMat },
    { x: -0.26, y: 0.02, len: 2.9, mat: crimsonPlumeMat },
    { x: 0.26,  y: 0.02, len: 2.9, mat: crimsonPlumeMat },
    { x: -0.48, y: -0.04, len: 2.35, mat: brightCoreMat },
    { x: 0.48,  y: -0.04, len: 2.35, mat: brightCoreMat },
  ];
  tailOffsets.forEach((to, idx) => {
    const tPivot = new THREE.Group();
    tPivot.position.set(to.x * 0.45, to.y, -0.78);
    const seg1 = new THREE.Mesh(new THREE.ConeGeometry(0.11, to.len, 7), to.mat);
    seg1.scale.set(1.0, 1.0, 0.22);
    seg1.rotation.x = -Math.PI * 0.5;
    seg1.position.set(to.x * 0.55, 0, -to.len * 0.48);
    const orb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 8, 8), brightCoreMat);
    orb.position.set(to.x * 0.85, 0, -to.len * 0.96);
    tPivot.add(seg1, orb);
    phoenix.add(tPivot);
    tailPlumes.push({ pivot: tPivot, phase: idx * 0.85, baseX: to.x });
  });

  const auraLight = new THREE.PointLight(0xff8a24, 3.8, 24, 1.5);
  phoenix.add(auraLight);

  phoenix.scale.setScalar(0.95);
  return { group: phoenix, leftWing, rightWing, tailPlumes, auraLight };
}

/** 精细大人冬日观众模型（羽绒服分层绗缝 + 毛领/衣摆 + 针织围巾垂尾 + 表情脸 + 发型/耳罩/毛线帽 + 手套 + 手机/小红灯笼） */
function createDetailedAdult(seed, coatColor, hatColor, scarfColor, sharedAssets) {
  const g = new THREE.Group();
  const coatMat = new THREE.MeshStandardMaterial({ color: coatColor, roughness: 0.65 });
  const pantsMat = new THREE.MeshStandardMaterial({ color: seed % 2 === 0 ? 0x20293d : 0x362d2a, roughness: 0.85 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x2a1d17, roughness: 0.78 });
  const furMat = new THREE.MeshStandardMaterial({ color: 0xf4eee6, roughness: 0.9 });
  const scarfMat = new THREE.MeshStandardMaterial({ color: scarfColor, roughness: 0.75 });
  const hatMat = new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.72 });
  const hairMat = new THREE.MeshStandardMaterial({ color: seed % 3 === 0 ? 0x3b261c : 0x1e1818, roughness: 0.82 });
  const mittenMat = new THREE.MeshStandardMaterial({ color: hatColor, roughness: 0.78 });

  // 1. 雪地靴 + 绒毛靴口 + 双腿
  [-0.115, 0.115].forEach((lx) => {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.13, 0.14, 0.22), bootMat);
    boot.position.set(lx, 0.07, 0.03);
    const bootFur = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.06, 8), furMat);
    bootFur.position.set(lx, 0.15, 0);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.072, 0.066, 0.56, 8), pantsMat);
    leg.position.set(lx, 0.44, 0);
    g.add(boot, bootFur, leg);
  });

  // 2. 分层绗缝蓬松羽绒服（三层羽绒格纹 + 绒毛下摆 + 门襟拉链条）
  const hemFur = new THREE.Mesh(new THREE.TorusGeometry(0.265, 0.045, 7, 16), furMat);
  hemFur.rotation.x = Math.PI * 0.5;
  hemFur.position.y = 0.66;
  g.add(hemFur);

  [
    { y: 0.76, rT: 0.25, rB: 0.27, h: 0.22 },
    { y: 0.96, rT: 0.23, rB: 0.25, h: 0.21 },
    { y: 1.15, rT: 0.19, rB: 0.23, h: 0.20 },
  ].forEach((tier) => {
    const seg = new THREE.Mesh(new THREE.CylinderGeometry(tier.rT, tier.rB, tier.h, 14), coatMat);
    seg.position.y = tier.y;
    g.add(seg);
  });

  // 中央门襟与亮扣
  const placket = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.58, 0.04), furMat);
  placket.position.set(0, 0.96, 0.225);
  g.add(placket);

  // 3. 温暖针织围巾 + 胸前垂带
  const scarfRing = new THREE.Mesh(new THREE.TorusGeometry(0.175, 0.058, 8, 16), scarfMat);
  scarfRing.rotation.x = Math.PI * 0.5;
  scarfRing.position.y = 1.28;
  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.34, 0.04), scarfMat);
  scarfTail.position.set(0.09, 1.10, 0.23);
  scarfTail.rotation.z = -0.14;
  g.add(scarfRing, scarfTail);

  // 4. 精细头部（表情五官贴图 + 发型 + 毛线帽/耳罩）
  const headGroup = new THREE.Group();
  headGroup.position.y = 1.49;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 16, 14), sharedAssets.adultFaceMat);
  head.rotation.y = -Math.PI * 0.5; // 让 Canvas 正面五官朝向 +Z
  headGroup.add(head);

  // 后脑与刘海头发
  const hairBack = new THREE.Mesh(new THREE.SphereGeometry(0.195, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.65), hairMat);
  hairBack.rotation.x = -0.28;
  hairBack.position.set(0, 0.02, -0.02);
  headGroup.add(hairBack);

  const isFemale = seed % 2 === 1;
  if (isFemale) {
    // 女生长发马尾/披发 + 毛绒耳罩
    const ponytail = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 10), hairMat);
    ponytail.scale.set(0.85, 1.45, 0.85);
    ponytail.position.set(0, -0.04, -0.22);
    headGroup.add(ponytail);

    if (seed % 4 === 1) {
      // 可爱毛绒冬日耳罩
      const band = new THREE.Mesh(new THREE.TorusGeometry(0.20, 0.022, 6, 16, Math.PI), hatMat);
      band.position.y = 0.02;
      headGroup.add(band);
      [-0.20, 0.20].forEach((ex) => {
        const muff = new THREE.Mesh(new THREE.SphereGeometry(0.078, 10, 10), furMat);
        muff.position.set(ex, 0.0, 0.0);
        headGroup.add(muff);
      });
    } else {
      // 贝雷帽 / 毛球针织帽
      const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.198, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.52), hatMat);
      beanie.position.y = 0.05;
      const brim = new THREE.Mesh(new THREE.TorusGeometry(0.188, 0.036, 7, 16), furMat);
      brim.rotation.x = Math.PI * 0.5;
      brim.position.y = 0.06;
      const pom = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), furMat);
      pom.position.y = 0.26;
      headGroup.add(beanie, brim, pom);
    }
  } else {
    // 男生针织翻边帽或雷锋护耳帽
    const beanie = new THREE.Mesh(new THREE.SphereGeometry(0.20, 14, 10, 0, Math.PI * 2, 0, Math.PI * 0.54), hatMat);
    beanie.position.y = 0.04;
    const cuff = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.038, 7, 16), hatMat);
    cuff.rotation.x = Math.PI * 0.5;
    cuff.position.y = 0.06;
    const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), furMat);
    pom.position.y = 0.25;
    headGroup.add(beanie, cuff, pom);
  }
  g.add(headGroup);

  // 5. 关节手臂 + 毛绒手套 + 多样观演道具（拍视频手机 / 中式小红灯笼 / 欢呼挥手）
  const propType = seed % 3; // 0=举手机拍摄 1=提中式小红灯笼 2=举手欢呼
  const rightArm = new THREE.Group();
  rightArm.position.set(0.26, 1.18, 0.04);
  const rUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.056, 0.44, 8), coatMat);
  rUpper.position.y = -0.20;
  const rMitten = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), mittenMat);
  rMitten.position.y = -0.44;
  rightArm.add(rUpper, rMitten);

  if (propType === 0) {
    rightArm.rotation.x = -2.15;
    rightArm.rotation.z = -0.15;
    const phoneBody = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.20, 0.025), new THREE.MeshStandardMaterial({ color: 0x1a1e28, roughness: 0.4 }));
    phoneBody.position.set(0, -0.49, 0.05);
    const phoneScreen = new THREE.Mesh(new THREE.PlaneGeometry(0.10, 0.17), new THREE.MeshBasicMaterial({ color: 0xffe4a8 }));
    phoneScreen.position.set(0, -0.49, 0.065);
    rightArm.add(phoneBody, phoneScreen);
  } else if (propType === 1) {
    rightArm.rotation.x = -1.15;
    rightArm.rotation.z = -0.18;
    const stick = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.32, 6), bootMat);
    stick.position.set(0, -0.46, 0.12);
    stick.rotation.x = Math.PI * 0.45;
    const miniLantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.105, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff4028 })
    );
    miniLantern.scale.set(0.95, 1.15, 0.95);
    miniLantern.position.set(0, -0.58, 0.26);
    rightArm.add(stick, miniLantern);
  } else {
    rightArm.rotation.x = -0.35;
    rightArm.rotation.z = -0.42;
  }
  g.add(rightArm);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.26, 1.18, 0.04);
  const lUpper = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.056, 0.44, 8), coatMat);
  lUpper.position.y = -0.20;
  const lMitten = new THREE.Mesh(new THREE.SphereGeometry(0.062, 8, 8), mittenMat);
  lMitten.position.y = -0.44;
  leftArm.add(lUpper, lMitten);
  leftArm.rotation.z = 0.24;
  g.add(leftArm);

  return { group: g, rightArm, leftArm, propType, isChild: false, sparklerTip: null };
}

/** 精细可爱小孩儿观众模型（圆润萌比例 + 熊耳/兔耳绒毛连帽棉服 + 手持仙女棒/冰糖葫芦/红灯笼） */
function createDetailedChild(seed, suitColor, accentColor, sharedAssets) {
  const g = new THREE.Group();
  const suitMat = new THREE.MeshStandardMaterial({ color: suitColor, roughness: 0.68 });
  const accentMat = new THREE.MeshStandardMaterial({ color: accentColor, roughness: 0.72 });
  const furMat = new THREE.MeshStandardMaterial({ color: 0xfff7f0, roughness: 0.88 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x5c3628, roughness: 0.76 });

  // 1. 肉嘟嘟短腿与小雪地靴
  [-0.088, 0.088].forEach((lx) => {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.11, 0.11, 0.17), bootMat);
    boot.position.set(lx, 0.055, 0.02);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.065, 0.06, 0.30, 8), suitMat);
    leg.position.set(lx, 0.24, 0);
    g.add(boot, leg);
  });

  // 2. 圆滚滚冬日宝宝羽绒连体棉服 + 胸前小绒球
  const belly = new THREE.Mesh(new THREE.SphereGeometry(0.24, 14, 12), suitMat);
  belly.scale.set(1.0, 1.18, 0.92);
  belly.position.y = 0.56;
  g.add(belly);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.052, 8, 14), accentMat);
  collar.rotation.x = Math.PI * 0.5;
  collar.position.y = 0.78;
  g.add(collar);

  // 3. 萌系圆圆宝宝大头 + 熊耳或兔耳连帽
  const headGroup = new THREE.Group();
  headGroup.position.y = 0.99;

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.195, 16, 14), sharedAssets.childFaceMat);
  head.rotation.y = -Math.PI * 0.5;
  headGroup.add(head);

  // 毛绒连帽圈边
  const hoodRim = new THREE.Mesh(new THREE.TorusGeometry(0.195, 0.042, 8, 16), furMat);
  hoodRim.position.set(0, 0.01, 0.02);
  headGroup.add(hoodRim);

  const hoodBack = new THREE.Mesh(new THREE.SphereGeometry(0.212, 14, 12, 0, Math.PI * 2, 0, Math.PI * 0.75), suitMat);
  hoodBack.rotation.x = -Math.PI * 0.42;
  hoodBack.position.set(0, 0.02, -0.02);
  headGroup.add(hoodBack);

  const isBunny = seed % 2 === 0;
  if (isBunny) {
    // 可爱长兔耳连帽
    [-0.10, 0.10].forEach((ex, ei) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.062, 10, 10), suitMat);
      ear.scale.set(0.82, 2.25, 0.58);
      ear.position.set(ex, 0.28, -0.02);
      ear.rotation.z = ei === 0 ? 0.22 : -0.35;
      headGroup.add(ear);
    });
  } else {
    // 可爱小熊圆耳朵连帽
    [-0.14, 0.14].forEach((ex) => {
      const ear = new THREE.Mesh(new THREE.SphereGeometry(0.072, 10, 10), suitMat);
      ear.position.set(ex, 0.19, -0.02);
      const inner = new THREE.Mesh(new THREE.SphereGeometry(0.042, 8, 8), furMat);
      inner.position.set(ex, 0.19, 0.025);
      headGroup.add(ear, inner);
    });
  }
  g.add(headGroup);

  // 4. 小手臂 + 特色道具（发光仙女棒 / 冰糖葫芦 / 小红灯笼）
  const propType = seed % 3; // 0=仙女棒 1=冰糖葫芦 2=小红灯笼
  const rightArm = new THREE.Group();
  rightArm.position.set(0.21, 0.69, 0.05);
  const rArm = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.048, 0.28, 8), suitMat);
  rArm.position.y = -0.12;
  const rGlove = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), furMat);
  rGlove.position.y = -0.27;
  rightArm.add(rArm, rGlove);
  rightArm.rotation.x = -1.75;
  rightArm.rotation.z = -0.22;

  let sparklerTip = null;
  if (propType === 0) {
    // 挥舞发光仙女棒（会实时喷出小星花！）
    const wire = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.34, 6), new THREE.MeshStandardMaterial({ color: 0xdddddd }));
    wire.position.set(0, -0.44, 0.04);
    sparklerTip = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), new THREE.MeshBasicMaterial({ color: 0xfff2a8 }));
    sparklerTip.position.set(0, -0.60, 0.06);
    rightArm.add(wire, sparklerTip);
  } else if (propType === 1) {
    // 传统冬日红色糖葫芦串！
    const bamboo = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.42, 6), new THREE.MeshStandardMaterial({ color: 0xdcb46c }));
    bamboo.position.set(0, -0.46, 0.03);
    rightArm.add(bamboo);
    const hawMat = new THREE.MeshStandardMaterial({ color: 0xdc1e2e, roughness: 0.16, metalness: 0.08 });
    for (let h = 0; h < 4; h++) {
      const berry = new THREE.Mesh(new THREE.SphereGeometry(0.048, 8, 8), hawMat);
      berry.position.set(0, -0.38 - h * 0.082, 0.03);
      rightArm.add(berry);
    }
  } else {
    // 宝宝提的小红宫灯
    const miniLantern = new THREE.Mesh(
      new THREE.SphereGeometry(0.09, 10, 10),
      new THREE.MeshBasicMaterial({ color: 0xff4a28 })
    );
    miniLantern.scale.set(0.95, 1.15, 0.95);
    miniLantern.position.set(0, -0.44, 0.12);
    rightArm.add(miniLantern);
  }
  g.add(rightArm);

  const leftArm = new THREE.Group();
  leftArm.position.set(-0.21, 0.69, 0.05);
  const lArm = new THREE.Mesh(new THREE.CylinderGeometry(0.052, 0.048, 0.28, 8), suitMat);
  lArm.position.y = -0.12;
  const lGlove = new THREE.Mesh(new THREE.SphereGeometry(0.055, 8, 8), furMat);
  lGlove.position.y = -0.27;
  leftArm.add(lArm, lGlove);
  leftArm.rotation.z = 0.35;
  g.add(leftArm);

  return { group: g, rightArm, leftArm, propType, isChild: true, sparklerTip };
}

/** 精细非遗打铁花艺人（中式盘扣工服 + 红绸腰带 + 编织竹笠 + 双手铁水勺/花棒） */
function createDetailedArtisan(sharedAssets) {
  const g = new THREE.Group();
  const outfitMat = new THREE.MeshStandardMaterial({ color: 0x1a2236, roughness: 0.72 });
  const trimMat = new THREE.MeshStandardMaterial({ color: 0x8f1d24, roughness: 0.68 });
  const sashMat = new THREE.MeshStandardMaterial({ color: 0xdc262e, roughness: 0.6 });
  const goldBtnMat = new THREE.MeshStandardMaterial({ color: 0xffcf54, roughness: 0.3, metalness: 0.7 });
  const bootMat = new THREE.MeshStandardMaterial({ color: 0x221b18, roughness: 0.85 });
  const woodMat = new THREE.MeshStandardMaterial({ color: 0x7c4824, roughness: 0.78 });

  // 双腿与布靴
  [-0.14, 0.14].forEach((lx) => {
    const boot = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.15, 0.23), bootMat);
    boot.position.set(lx, 0.075, 0.03);
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.085, 0.076, 0.66, 9), outfitMat);
    leg.position.set(lx, 0.44, 0);
    g.add(boot, leg);
  });

  // 中式对襟工装 + 红边立领 + 盘扣
  const torso = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.27, 0.80, 14), outfitMat);
  torso.position.y = 1.10;
  g.add(torso);

  const collar = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.16, 0.10, 12), trimMat);
  collar.position.y = 1.50;
  g.add(collar);

  for (let b = 0; b < 4; b++) {
    const knot = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.024, 0.03), goldBtnMat);
    knot.position.set(0, 1.38 - b * 0.11, 0.235);
    g.add(knot);
  }

  // 红绸束腰带 + 飘带
  const sash = new THREE.Mesh(new THREE.TorusGeometry(0.255, 0.052, 8, 16), sashMat);
  sash.rotation.x = Math.PI * 0.5;
  sash.position.y = 0.85;
  const sashEnd = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.34, 0.03), sashMat);
  sashEnd.position.set(-0.16, 0.68, 0.22);
  sashEnd.rotation.z = 0.18;
  g.add(sash, sashEnd);

  // 面部与编织防烫竹笠
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.185, 14, 12), sharedAssets.adultFaceMat);
  head.rotation.y = -Math.PI * 0.5;
  head.position.y = 1.66;
  g.add(head);

  const strawHat = new THREE.Mesh(new THREE.ConeGeometry(0.48, 0.21, 20), sharedAssets.strawHatMat);
  strawHat.position.y = 1.82;
  const hatTop = new THREE.Mesh(new THREE.SphereGeometry(0.06, 8, 8), sashMat);
  hatTop.position.y = 1.93;
  g.add(strawHat, hatTop);

  // 挥动击打花棒 + 炽红铁水勺组
  const swingArms = new THREE.Group();
  swingArms.position.set(0, 1.38, 0.14);

  [-0.27, 0.27].forEach((ax) => {
    const sleeve = new THREE.Mesh(new THREE.CylinderGeometry(0.068, 0.058, 0.56, 8), outfitMat);
    sleeve.position.set(ax, -0.08, 0.22);
    sleeve.rotation.x = Math.PI * 0.42;
    const cuff = new THREE.Mesh(new THREE.CylinderGeometry(0.062, 0.062, 0.07, 8), trimMat);
    cuff.position.set(ax, -0.15, 0.48);
    cuff.rotation.x = Math.PI * 0.42;
    swingArms.add(sleeve, cuff);
  });

  // 左手持铁水勺 + 右手持柳木花棒
  const ladleStick = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.036, 1.48, 8), woodMat);
  ladleStick.rotation.x = Math.PI * 0.44;
  ladleStick.position.set(-0.14, -0.02, 0.70);
  const strikerPaddle = new THREE.Mesh(new THREE.BoxGeometry(0.10, 0.045, 1.15), woodMat);
  strikerPaddle.position.set(0.22, -0.04, 0.62);
  strikerPaddle.rotation.y = -0.18;

  const moltenTip = new THREE.Mesh(
    new THREE.SphereGeometry(0.115, 12, 12),
    new THREE.MeshBasicMaterial({ color: 0xffdf78 })
  );
  moltenTip.position.set(-0.14, 0.12, 1.38);
  swingArms.add(ladleStick, strikerPaddle, moltenTip);

  g.add(swingArms);
  return { group: g, swingArms, moltenTip };
}

export function buildIceIronFlowerShow(scene, sharedUniforms) {
  const root = new THREE.Group();
  const blenderLoader = new GLTFLoader();

  const stageCenter = new THREE.Vector3(9.6, 0.11, -15.8);
  const lakeCenter = new THREE.Vector3(0.0, 0.08, -19.5);

  const sharedAssets = {
    adultFaceMat: new THREE.MeshStandardMaterial({ map: createCuteFaceTexture(false), roughness: 0.6 }),
    childFaceMat: new THREE.MeshStandardMaterial({ map: createCuteFaceTexture(true), roughness: 0.58 }),
    strawHatMat: new THREE.MeshStandardMaterial({ map: createStrawHatTexture(), roughness: 0.8 }),
  };

  // 1. 圣诞树与雪山之间的晶莹冰湖（Reflective Glacial Ice + 实时铁花/凤凰倒影）
  const iceUniforms = {
    uTime: sharedUniforms.uTime,
    uIronGlow: { value: 0.35 },
    uStagePos: { value: stageCenter.clone() },
    uPhoenixPos: { value: new THREE.Vector3(9.6, 8.0, -15.8) },
  };

  const iceGeo = new THREE.CircleGeometry(1.0, 72);
  iceGeo.rotateX(-Math.PI / 2);
  const iceMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: true,
    uniforms: iceUniforms,
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vWorldPos = wp.xyz;
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,
    fragmentShader: /* glsl */ `
      uniform float uTime;
      uniform float uIronGlow;
      uniform vec3 uStagePos;
      uniform vec3 uPhoenixPos;
      varying vec2 vUv;
      varying vec3 vWorldPos;
      void main() {
        vec2 centered = (vUv - 0.5) * 2.0;
        float r = length(centered);
        if (r > 1.0) discard;

        float frostWave = sin(vWorldPos.x * 0.42 + vWorldPos.z * 0.31) * 0.5 + 0.5;
        vec3 deepIce = vec3(0.08, 0.19, 0.34);
        vec3 paleIce = vec3(0.24, 0.44, 0.64);
        vec3 col = mix(deepIce, paleIce, frostWave * 0.55 + (1.0 - r) * 0.25);

        float crackA = abs(sin(vWorldPos.x * 1.4 + sin(vWorldPos.z * 0.9) * 1.8));
        float crackB = abs(cos(vWorldPos.z * 1.25 - cos(vWorldPos.x * 0.85) * 1.5));
        float cracks = smoothstep(0.06, 0.0, min(crackA, crackB)) * 0.26;
        col += vec3(0.55, 0.82, 1.0) * cracks;

        float moonSpec = exp(-pow((vWorldPos.x - 4.0) * 0.08, 2.0) - pow((vWorldPos.z + 20.0) * 0.14, 2.0)) * 0.32;
        col += vec3(0.62, 0.82, 1.0) * moonSpec;

        float dStage = length(vWorldPos.xz - uStagePos.xz);
        float ripple = 0.82 + 0.18 * sin(dStage * 2.2 - uTime * 5.0);
        float ironRefl = exp(-dStage * dStage * 0.028) * uIronGlow * ripple;
        col += vec3(1.0, 0.56, 0.14) * ironRefl * 1.4;
        col += vec3(1.0, 0.90, 0.52) * exp(-dStage * dStage * 0.14) * uIronGlow;

        float dPhx = length(vWorldPos.xz - uPhoenixPos.xz);
        float phxRefl = exp(-dPhx * dPhx * 0.065) * 0.72;
        col += vec3(1.0, 0.48, 0.16) * phxRefl;

        float snowRim = smoothstep(0.76, 0.98, r);
        col = mix(col, vec3(0.46, 0.58, 0.76), snowRim * 0.65);
        float alpha = 1.0 - smoothstep(0.84, 1.0, r);
        gl_FragColor = vec4(col, alpha * 0.94);
      }
    `,
  });
  const iceMesh = new THREE.Mesh(iceGeo, iceMat);
  iceMesh.position.copy(lakeCenter);
  iceMesh.scale.set(27.0, 1.0, 11.4);
  root.add(iceMesh);

  // 2. 冰面中心非遗打铁花圆台 + 炽热熔铁炉 + 两位精细艺人
  const stageGroup = new THREE.Group();
  stageGroup.position.copy(stageCenter);

  const platform = new THREE.Mesh(
    new THREE.CylinderGeometry(1.82, 2.12, 0.22, 28),
    new THREE.MeshStandardMaterial({ color: 0x262c3a, roughness: 0.85, metalness: 0.15 })
  );
  platform.position.y = 0.11;
  stageGroup.add(platform);

  const furnaceBody = new THREE.Mesh(
    new THREE.CylinderGeometry(0.48, 0.64, 0.94, 16),
    new THREE.MeshStandardMaterial({ color: 0x4b2a22, roughness: 0.9 })
  );
  furnaceBody.position.set(0, 0.65, 0);
  stageGroup.add(furnaceBody);

  const moltenPot = new THREE.Mesh(
    new THREE.CylinderGeometry(0.39, 0.37, 0.13, 16),
    new THREE.MeshBasicMaterial({ color: 0xffc648 })
  );
  moltenPot.position.set(0, 1.12, 0);
  stageGroup.add(moltenPot);

  const furnaceLight = new THREE.PointLight(0xff6b1c, 3.4, 19, 1.5);
  furnaceLight.position.set(0, 1.85, 0);
  stageGroup.add(furnaceLight);

  const ironBurstLight = new THREE.PointLight(0xffb43c, 0.0, 44, 1.3);
  ironBurstLight.position.set(0, 6.2, 0);
  stageGroup.add(ironBurstLight);

  const artisanA = createDetailedArtisan(sharedAssets);
  artisanA.group.position.set(-0.92, 0.22, 0.35);
  artisanA.group.rotation.y = 0.45;
  stageGroup.add(artisanA.group);

  const artisanB = createDetailedArtisan(sharedAssets);
  artisanB.group.position.set(0.92, 0.22, 0.28);
  artisanB.group.rotation.y = -0.52;
  stageGroup.add(artisanB.group);

  // 8 盏中式红宫灯围栏
  const lanternPostMat = new THREE.MeshStandardMaterial({ color: 0x2b1d1a, roughness: 0.75 });
  const redLanternMat = new THREE.MeshStandardMaterial({
    color: 0xe62028,
    emissive: 0xff3b18,
    emissiveIntensity: 1.2,
    roughness: 0.4,
  });
  const goldCapMat = new THREE.MeshStandardMaterial({ color: 0xffcf54, roughness: 0.35, metalness: 0.65 });
  for (let i = 0; i < 8; i++) {
    const a = (i / 8) * Math.PI * 2 + 0.35;
    const lr = 4.35;
    const post = new THREE.Group();
    post.position.set(Math.cos(a) * lr, 0, Math.sin(a) * lr * 0.84);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.055, 2.08, 6), lanternPostMat);
    pole.position.y = 1.04;
    const arm = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.05, 0.05), lanternPostMat);
    arm.position.set(0.18, 2.02, 0);
    const lantern = new THREE.Mesh(new THREE.SphereGeometry(0.22, 12, 10), redLanternMat);
    lantern.scale.set(0.95, 1.18, 0.95);
    lantern.position.set(0.36, 1.78, 0);
    const cap = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.12, 0.06, 8), goldCapMat);
    cap.position.set(0.36, 2.03, 0);
    post.add(pole, arm, lantern, cap);
    post.lookAt(stageCenter.x, 0, stageCenter.z);
    stageGroup.add(post);
  }

  root.add(stageGroup);

  // 3. 围绕打铁花圆场的 6 位静态精细冬日观众（4 位大人 + 2 位可爱小孩儿，左侧冰面留空不站人，距离宽敞不跳动！）
  const adultCoats = [0xc82d42, 0x264c82, 0xdf9230, 0x6f3e8c];
  const childSuits = [0xff72a4, 0x58c4ff];
  const hats = [0xff4b68, 0xffe28a, 0x62b4ff, 0xf8f4ee];
  const scarves = [0xffe094, 0xff4c6a, 0x70d2ff, 0xf6f0e6];
  const spectators = [];

  // 围绕打铁花中心呈宽敞半环站立（半径 7.0~7.8，错落分布、静态安稳观赏）
  const viewerLayout = [
    { ang: -0.35, rad: 7.3, isChild: false, seed: 0 },
    { ang: -0.18, rad: 6.7, isChild: true,  seed: 0 },
    { ang:  0.48, rad: 7.5, isChild: false, seed: 1 },
    { ang:  1.18, rad: 7.4, isChild: false, seed: 2 },
    { ang:  1.34, rad: 6.8, isChild: true,  seed: 1 },
    { ang:  2.25, rad: 7.4, isChild: false, seed: 3 },
  ];
  viewerLayout.forEach((v, idx) => {
    const sx = stageCenter.x + Math.cos(v.ang) * v.rad;
    const sz = stageCenter.z + Math.sin(v.ang) * v.rad * 0.82;
    const fig = v.isChild
      ? createDetailedChild(v.seed, childSuits[v.seed % childSuits.length], scarves[(idx + 1) % scarves.length], sharedAssets)
      : createDetailedAdult(v.seed, adultCoats[v.seed % adultCoats.length], hats[v.seed % hats.length], scarves[v.seed % scarves.length], sharedAssets);
    fig.group.position.set(sx, 0.10, sz);
    fig.group.scale.setScalar(v.isChild ? 1.02 : 1.0);
    fig.group.lookAt(stageCenter.x, 0.10, stageCenter.z);
    root.add(fig.group);
    spectators.push({ ...fig, baseY: 0.10, phase: idx * 0.9, modelKind: v.isChild ? 'child' : 'adult' });
  });

  // Blender 导出的冬日人物作为高细节替换层。程序化人物先立即显示，GLB 到达后无缝替换，
  // 网络或静态托管异常时继续使用原有程序化模型。
  // Blender 文件使用 Z-up，而导出脚本中的人物几何是按 Blender 的 Y 轴搭建的。
  // glTF 加载后这会让人物沿深度方向躺倒。统一旋转到 Three.js 的 Y-up，
  // 再按包围盒把脚底归零，保证站立模型与冰面贴合。
  const normalizeBlenderModel = (model, kind) => {
    if (kind !== 'winter' && kind !== 'phoenix') return;
    model.rotation.x = Math.PI * 0.5;
    model.updateMatrixWorld(true);
    const bounds = new THREE.Box3().setFromObject(model);
    if (!bounds.isEmpty()) {
      model.position.y -= bounds.min.y;
      model.position.x -= (bounds.min.x + bounds.max.x) * 0.5;
    }
  };

  const replaceWithBlenderModel = (target, sourceScene, scale = 1, kind = 'winter') => {
    if (!target || !sourceScene) return null;
    const replacement = sourceScene.clone(true);
    replacement.scale.setScalar(scale);
    normalizeBlenderModel(replacement, kind);
    replacement.traverse((obj) => {
      if (obj.isMesh) {
        obj.castShadow = false;
        obj.receiveShadow = true;
        if (obj.material) obj.material.needsUpdate = true;
      }
    });
    target.clear();
    target.add(replacement);
    return replacement;
  };

  const loadBlenderAsset = (url, onReady) => {
    blenderLoader.load(
      url,
      (gltf) => onReady(gltf.scene),
      undefined,
      (error) => console.warn(`[blender-assets] fallback to procedural model for ${url}`, error)
    );
  };

  loadBlenderAsset('./models/winter-adult.glb', (adultModel) => {
    spectators.filter((sp) => sp.modelKind === 'adult').forEach((sp) => {
      sp.blenderModel = replaceWithBlenderModel(sp.group, adultModel, 1.0, 'winter');
      sp.rightArm = null;
      sp.sparklerTip = null;
    });
  });
  loadBlenderAsset('./models/winter-child.glb', (childModel) => {
    spectators.filter((sp) => sp.modelKind === 'child').forEach((sp) => {
      sp.blenderModel = replaceWithBlenderModel(sp.group, childModel, 1.02, 'winter');
      sp.rightArm = null;
      sp.sparklerTip = null;
    });
  });

  // 4. 中国景区特色「火凤凰伴飞」
  const phoenixRig = createFirePhoenix();
  phoenixRig.group.position.set(stageCenter.x, 8.2, stageCenter.z);
  root.add(phoenixRig.group);

  // 景区伴飞凤凰也使用 Blender 导出的分层羽毛模型。保留程序化凤凰作为加载失败降级。
  loadBlenderAsset('./models/phoenix.glb', (phoenixModel) => {
    const replacement = replaceWithBlenderModel(phoenixRig.group, phoenixModel, 1.15, 'phoenix');
    if (!replacement) return;
    phoenixRig.leftWing = replacement.getObjectByName('Phoenix_Wing_L') || new THREE.Group();
    phoenixRig.rightWing = replacement.getObjectByName('Phoenix_Wing_R') || new THREE.Group();
    phoenixRig.tailPlumes = [];
    replacement.traverse((child) => {
      if (child.name && child.name.startsWith('Phoenix_Tail_')) {
        phoenixRig.tailPlumes.push({ pivot: child, phase: Number(child.name.split('_').pop()) * 0.85 });
      }
    });
  });

  // 5. 写实 4K 炽金打铁花 + 3段弯曲抛物线铁水流光弧（4800 粒子 + 14400 弯曲流光金丝）
  const MAX_IRON = 4800;
  const IRON_SEGS = 3;
  const iPos = new Float32Array(MAX_IRON * 3);
  const iVel = new Float32Array(MAX_IRON * 3);
  const iCol = new Float32Array(MAX_IRON * 3);
  const iLife = new Float32Array(MAX_IRON);
  const iMaxLife = new Float32Array(MAX_IRON);
  const iSize = new Float32Array(MAX_IRON);
  const iBounce = new Float32Array(MAX_IRON);
  let iCursor = 0;

  // 5A. 高光星芒粒子头
  const ironGeo = new THREE.BufferGeometry();
  ironGeo.setAttribute('position', new THREE.BufferAttribute(iPos, 3));
  ironGeo.setAttribute('aColor', new THREE.BufferAttribute(iCol, 3));
  ironGeo.setAttribute('aLife', new THREE.BufferAttribute(iLife, 1));
  ironGeo.setAttribute('aSize', new THREE.BufferAttribute(iSize, 1));

  const ironMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    uniforms: {
      uTime: sharedUniforms.uTime,
      uPixelRatio: { value: Math.min(window.devicePixelRatio || 1, 3) },
    },
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aLife;
      attribute float aSize;
      uniform float uTime;
      uniform float uPixelRatio;
      varying vec3 vColor;
      varying float vAlpha;
      varying float vLife;
      void main() {
        vColor = aColor;
        vLife = aLife;
        float crackle = 0.72 + 0.28 * sin(uTime * 38.0 + position.x * 7.5 + position.y * 5.2);
        vAlpha = smoothstep(0.0, 0.22, aLife) * crackle;
        vec4 mvPos = modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aLife > 0.001
          ? clamp(aSize * (0.42 + 0.68 * aLife) * uPixelRatio * (46.0 / max(8.0, -mvPos.z)), 1.5, 32.0)
          : 0.0;
        gl_Position = projectionMatrix * mvPos;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      varying float vLife;
      void main() {
        if (vAlpha <= 0.01) discard;
        vec2 uv = gl_PointCoord - 0.5;
        float d = length(uv);
        if (d > 0.5) discard;
        float core = exp(-d * d * 125.0);
        float halo = exp(-d * d * 24.0) * 0.54;
        float spark = (exp(-abs(uv.x) * 42.0) * exp(-abs(uv.y) * 9.0)
                     + exp(-abs(uv.y) * 42.0) * exp(-abs(uv.x) * 9.0)) * 0.44;
        vec3 hotCol = mix(vec3(1.0, 0.32, 0.04), vColor, smoothstep(0.0, 0.52, vLife));
        vec3 col = mix(hotCol, vec3(1.0, 0.99, 0.95), core * 0.86);
        gl_FragColor = vec4(col * (1.32 + core * 1.5), clamp((core + halo + spark * vLife) * vAlpha, 0.0, 1.0));
      }
    `,
  });
  const ironPoints = new THREE.Points(ironGeo, ironMat);
  ironPoints.frustumCulled = false;
  root.add(ironPoints);

  // 5B. 写实 3 段弯曲抛物线铁水流光丝（LineSegments：呈现真实长曝光液态熔金瀑布弧线！）
  const sPos = new Float32Array(MAX_IRON * IRON_SEGS * 2 * 3);
  const sCol = new Float32Array(MAX_IRON * IRON_SEGS * 2 * 3);
  const sAlpha = new Float32Array(MAX_IRON * IRON_SEGS * 2);
  const streakGeo = new THREE.BufferGeometry();
  streakGeo.setAttribute('position', new THREE.BufferAttribute(sPos, 3));
  streakGeo.setAttribute('aColor', new THREE.BufferAttribute(sCol, 3));
  streakGeo.setAttribute('aAlpha', new THREE.BufferAttribute(sAlpha, 1));

  const streakMat = new THREE.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
    vertexShader: /* glsl */ `
      attribute vec3 aColor;
      attribute float aAlpha;
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        vColor = aColor;
        vAlpha = aAlpha;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vColor;
      varying float vAlpha;
      void main() {
        if (vAlpha <= 0.008) discard;
        gl_FragColor = vec4(vColor * 1.48, clamp(vAlpha, 0.0, 1.0));
      }
    `,
  });
  const streakLines = new THREE.LineSegments(streakGeo, streakMat);
  streakLines.frustumCulled = false;
  root.add(streakLines);

  const spawnIronSpark = (pos, vel, color, life, size, bounce = 1) => {
    const idx = iCursor;
    iCursor = (iCursor + 1) % MAX_IRON;
    iPos[idx * 3] = pos.x;
    iPos[idx * 3 + 1] = pos.y;
    iPos[idx * 3 + 2] = pos.z;
    iVel[idx * 3] = vel.x;
    iVel[idx * 3 + 1] = vel.y;
    iVel[idx * 3 + 2] = vel.z;
    iCol[idx * 3] = color.r;
    iCol[idx * 3 + 1] = color.g;
    iCol[idx * 3 + 2] = color.b;
    iLife[idx] = 1.0;
    iMaxLife[idx] = life;
    iSize[idx] = size;
    iBounce[idx] = bounce;
  };

  // 6. 打铁花频率调度与演出动画
  const config = { frequency: 'medium', onStrike: null };
  const getFreqSpec = () =>
    IRON_FLOWER_FREQUENCIES.find((f) => f.id === config.frequency) || IRON_FLOWER_FREQUENCIES[2];

  let strikeCooldown = 1.5;
  let activeArtisan = 0;
  let swingAnim = 0;
  let cheerBoost = 0;
  let ironGlowEnergy = 0.35;

  const tmpPos = new THREE.Vector3();
  const tmpVel = new THREE.Vector3();
  const tmpWorld = new THREE.Vector3();
  const cWhiteGold = new THREE.Color(0xfff5cc);
  const cMoltenGold = new THREE.Color(0xffc038);
  const cFieryAmber = new THREE.Color(0xff6c14);
  const cPhoenixRed = new THREE.Color(0xff3e18);

  /** 艺人双棒击打铁水，甩出 4K 高密拉丝万朵金花瀑布！ */
  const triggerStrike = () => {
    activeArtisan = 1 - activeArtisan;
    swingAnim = 1.0;
    cheerBoost = 1.0;
    ironGlowEnergy = 1.65;

    const origin = stageCenter.clone().add(new THREE.Vector3(activeArtisan === 0 ? -0.55 : 0.55, 1.68, 0.25));

    const totalSparks = 420;
    for (let i = 0; i < totalSparks; i++) {
      const az = Math.random() * Math.PI * 2;
      const elev = 0.52 + Math.random() * 0.94;
      const sp = 8.0 + Math.random() * 9.2;
      const horiz = Math.cos(elev) * sp * (0.85 + Math.random() * 0.55);
      const vy = Math.sin(elev) * sp * 1.18 + 2.3;
      tmpVel.set(Math.cos(az) * horiz, vy, Math.sin(az) * horiz * 0.86);

      const col = i % 5 === 0 ? cWhiteGold : i % 2 === 0 ? cMoltenGold : cFieryAmber;
      spawnIronSpark(origin, tmpVel, col, 2.2 + Math.random() * 1.45, i % 4 === 0 ? 11.5 : 8.2, 1);
    }

    for (let i = 0; i < 85; i++) {
      const az = Math.random() * Math.PI * 2;
      const sp = 3.2 + Math.random() * 6.8;
      tmpVel.set(Math.cos(az) * sp, 4.8 + Math.random() * 7.2, Math.sin(az) * sp);
      spawnIronSpark(origin, tmpVel, cWhiteGold, 0.85 + Math.random() * 0.5, 12.5, 0);
    }

    if (typeof config.onStrike === 'function') config.onStrike();
  };

  const setConfig = ({ frequency, onStrike } = {}) => {
    if (typeof frequency === 'string') {
      config.frequency = frequency;
      const spec = getFreqSpec();
      strikeCooldown = frequency === 'off' ? 999999 : Math.min(strikeCooldown, spec.min * 0.55);
    }
    if (typeof onStrike === 'function') config.onStrike = onStrike;
  };

  const getConfig = () => ({ frequency: config.frequency });

  const prevPhoenixPos = new THREE.Vector3();
  const nextPhoenixPos = new THREE.Vector3();
  let phoenixEmitAcc = 0;

  const update = (dt, elapsed) => {
    if (config.frequency !== 'off') {
      strikeCooldown -= dt;
      if (strikeCooldown <= 0) {
        triggerStrike();
        const spec = getFreqSpec();
        strikeCooldown = spec.min + Math.random() * (spec.max - spec.min);
      }
    }

    if (swingAnim > 0) swingAnim = Math.max(0, swingAnim - dt * 1.75);
    const strikeCurve = Math.sin(swingAnim * Math.PI);
    artisanA.swingArms.rotation.x = activeArtisan === 0 ? -strikeCurve * 1.38 : -0.15 + Math.sin(elapsed * 2.1) * 0.12;
    artisanB.swingArms.rotation.x = activeArtisan === 1 ? -strikeCurve * 1.38 : -0.15 + Math.cos(elapsed * 2.1) * 0.12;

    furnaceLight.intensity = 3.0 + Math.sin(elapsed * 9.5) * 0.65 + ironGlowEnergy * 1.25;
    ironGlowEnergy = Math.max(0.32, ironGlowEnergy - dt * 0.7);
    ironBurstLight.intensity = Math.max(0, (ironGlowEnergy - 0.35) * 10.0);
    iceUniforms.uIronGlow.value = ironGlowEnergy;

    if (Math.random() < dt * 32) {
      tmpPos.set(stageCenter.x + (Math.random() - 0.5) * 0.45, 1.30, stageCenter.z + (Math.random() - 0.5) * 0.45);
      tmpVel.set((Math.random() - 0.5) * 0.85, 2.0 + Math.random() * 1.8, (Math.random() - 0.5) * 0.85);
      spawnIronSpark(tmpPos, tmpVel, cFieryAmber, 0.9, 6.2, 0);
    }

    // 冰面观众保持静态稳立观演（不跳动），仅保留小孩儿手中仙女棒的细腻火花
    cheerBoost = Math.max(0, cheerBoost - dt * 0.52);
    for (let i = 0; i < spectators.length; i++) {
      const sp = spectators[i];
      sp.group.position.y = sp.baseY;
      if (sp.isChild && sp.propType === 0 && sp.sparklerTip && Math.random() < dt * 16) {
        sp.sparklerTip.getWorldPosition(tmpWorld);
        tmpVel.set((Math.random() - 0.5) * 1.4, 0.7 + Math.random() * 1.0, (Math.random() - 0.5) * 1.4);
        spawnIronSpark(tmpWorld, tmpVel, cWhiteGold, 0.35 + Math.random() * 0.25, 5.2, 0);
      }
    }

    // 火凤凰伴飞动画与流光拖尾
    const phxEnabled = config.frequency !== 'off';
    phoenixRig.group.visible = phxEnabled;
    if (phxEnabled) {
      const ang = elapsed * 0.52;
      const calcPos = (t, out) => {
        const px = 4.5 + Math.cos(t) * 11.8 + Math.sin(t * 2.0) * 2.4;
        const pz = -16.8 + Math.sin(t) * 5.2;
        const py = 7.4 + Math.sin(t * 2.0) * 2.2 + Math.cos(t * 1.0) * 0.9;
        return out.set(px, py, pz);
      };
      calcPos(ang, prevPhoenixPos);
      calcPos(ang + 0.05, nextPhoenixPos);

      phoenixRig.group.position.copy(prevPhoenixPos);
      phoenixRig.group.lookAt(nextPhoenixPos);
      phoenixRig.group.rotation.z += Math.cos(ang) * 0.24;

      const flap = Math.sin(elapsed * 6.4) * 0.52;
      phoenixRig.leftWing.rotation.z = flap;
      phoenixRig.rightWing.rotation.z = -flap;
      for (const tp of phoenixRig.tailPlumes) {
        tp.pivot.rotation.x = Math.sin(elapsed * 5.2 - tp.phase) * 0.22;
        tp.pivot.rotation.y = Math.cos(elapsed * 3.8 + tp.phase) * 0.14;
      }

      iceUniforms.uPhoenixPos.value.copy(prevPhoenixPos);

      phoenixEmitAcc += dt * 95;
      while (phoenixEmitAcc >= 1) {
        phoenixEmitAcc -= 1;
        tmpPos.copy(prevPhoenixPos).add(
          new THREE.Vector3((Math.random() - 0.5) * 1.5, (Math.random() - 0.5) * 0.5, (Math.random() - 0.5) * 1.3)
        );
        tmpVel.set((Math.random() - 0.5) * 1.4, -0.5 - Math.random() * 1.3, (Math.random() - 0.5) * 1.4);
        const col = Math.random() < 0.35 ? cPhoenixRed : Math.random() < 0.72 ? cMoltenGold : cWhiteGold;
        spawnIronSpark(tmpPos, tmpVel, col, 1.2 + Math.random() * 0.65, 8.2, 0);
      }
    }

    // 同步更新粒子头 + 3段真实重力弯曲抛物线铁水流光弧（含落冰弹跳裂变火星！）
    let dirty = false;
    for (let i = 0; i < MAX_IRON; i++) {
      const baseV = i * IRON_SEGS * 2;
      if (iLife[i] > 0) {
        dirty = true;
        iLife[i] = Math.max(0, iLife[i] - dt / iMaxLife[i]);
        const i3 = i * 3;
        const px = (iPos[i3] += iVel[i3] * dt);
        const py = (iPos[i3 + 1] += iVel[i3 + 1] * dt);
        const pz = (iPos[i3 + 2] += iVel[i3 + 2] * dt);

        const d = Math.pow(0.978, dt * 60);
        const vx = (iVel[i3] *= d);
        const vy = (iVel[i3 + 1] = iVel[i3 + 1] * d - 6.8 * dt);
        const vz = (iVel[i3 + 2] *= d);

        if (iBounce[i] > 0.5 && py <= 0.14 && vy < 0) {
          iPos[i3 + 1] = 0.14;
          iVel[i3 + 1] = -vy * (0.30 + Math.random() * 0.22);
          iVel[i3] *= 0.72;
          iVel[i3 + 2] *= 0.72;
          iBounce[i] = 0;

          if (Math.random() < 0.38) {
            tmpPos.set(px, 0.16, pz);
            tmpVel.set((Math.random() - 0.5) * 3.8, 1.4 + Math.random() * 2.2, (Math.random() - 0.5) * 3.8);
            spawnIronSpark(tmpPos, tmpVel, cWhiteGold, 0.45 + Math.random() * 0.3, 6.2, 0);
          }
        }

        // 写入 3 段真实重力弯曲抛物线铁水流光丝
        const totalT = 0.175;
        const life = iLife[i];
        const baseA = Math.min(1.0, life * 1.38);
        const curX = iPos[i3];
        const curY = iPos[i3 + 1];
        const curZ = iPos[i3 + 2];
        const curVx = iVel[i3];
        const curVy = iVel[i3 + 1];
        const curVz = iVel[i3 + 2];

        for (let seg = 0; seg < IRON_SEGS; seg++) {
          const t0 = (seg / IRON_SEGS) * totalT;
          const t1 = ((seg + 1) / IRON_SEGS) * totalT;
          const vIdx = baseV + seg * 2;
          const pIdx = vIdx * 3;
          sPos[pIdx] = curX - curVx * t0;
          sPos[pIdx + 1] = Math.max(0.11, curY - curVy * t0 - 0.5 * 6.8 * t0 * t0);
          sPos[pIdx + 2] = curZ - curVz * t0;
          sPos[pIdx + 3] = curX - curVx * t1;
          sPos[pIdx + 4] = Math.max(0.11, curY - curVy * t1 - 0.5 * 6.8 * t1 * t1);
          sPos[pIdx + 5] = curZ - curVz * t1;

          const w0 = seg === 0 ? 0.28 : 0.0;
          const cool = seg === IRON_SEGS - 1 ? 0.45 : 0.78;
          sCol[pIdx] = Math.min(1, iCol[i3] + w0);
          sCol[pIdx + 1] = Math.min(1, iCol[i3 + 1] + w0 * 0.8);
          sCol[pIdx + 2] = Math.min(1, iCol[i3 + 2] + w0 * 0.5);
          sCol[pIdx + 3] = iCol[i3];
          sCol[pIdx + 4] = iCol[i3 + 1] * cool;
          sCol[pIdx + 5] = iCol[i3 + 2] * cool * 0.4;

          sAlpha[vIdx] = baseA * (1.0 - seg / IRON_SEGS);
          sAlpha[vIdx + 1] = baseA * (1.0 - (seg + 1) / IRON_SEGS);
        }
      } else if (sAlpha[baseV] > 0) {
        dirty = true;
        for (let k = 0; k < IRON_SEGS * 2; k++) {
          sAlpha[baseV + k] = 0;
        }
      }
    }

    if (dirty) {
      ironGeo.attributes.position.needsUpdate = true;
      ironGeo.attributes.aColor.needsUpdate = true;
      ironGeo.attributes.aLife.needsUpdate = true;
      ironGeo.attributes.aSize.needsUpdate = true;
      streakGeo.attributes.position.needsUpdate = true;
      streakGeo.attributes.aColor.needsUpdate = true;
      streakGeo.attributes.aAlpha.needsUpdate = true;
    }
  };

  scene.add(root);

  return {
    root,
    stageCenter,
    triggerStrike,
    setConfig,
    getConfig,
    update,
  };
}
