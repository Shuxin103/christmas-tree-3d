import * as THREE from 'three';
import { getTreeRadiusAtHeight } from './sceneElements.js';

/**
 * 可爱西式圣诞摆件工厂：
 * 包含凯蒂猫风白猫 (Kitty)、大耳白兔/玉桂狗风小狗、粉帽萌兔、姜饼小人、迷你雪人、圣诞帽泰迪熊。
 * 所有摆件均采用精致的圆润动漫 Q 版比例、带眼睛高光与腮红，既可挂在树枝上，也可摆在树底雪地前排！
 */

function createSharedMaterials() {
  return {
    whitePlush: new THREE.MeshStandardMaterial({ color: 0xfffaf6, roughness: 0.45, metalness: 0.02, emissive: 0x564e4a, emissiveIntensity: 0.45 }),
    creamPlush: new THREE.MeshStandardMaterial({ color: 0xffe8cc, roughness: 0.50, metalness: 0.02, emissive: 0x4d3f2c, emissiveIntensity: 0.40 }),
    kittyRed: new THREE.MeshStandardMaterial({ color: 0xf21b3c, roughness: 0.34, metalness: 0.06, emissive: 0x620816, emissiveIntensity: 0.46 }),
    sakuraPink: new THREE.MeshStandardMaterial({ color: 0xff9ec4, roughness: 0.44, metalness: 0.02, emissive: 0x5c263c, emissiveIntensity: 0.44 }),
    blushPink: new THREE.MeshStandardMaterial({ color: 0xff789e, roughness: 0.52, metalness: 0.0, emissive: 0x5c1c30, emissiveIntensity: 0.42 }),
    skyBlue: new THREE.MeshStandardMaterial({ color: 0x4ab0ff, roughness: 0.22, metalness: 0.08, emissive: 0x164468, emissiveIntensity: 0.42 }),
    noseYellow: new THREE.MeshStandardMaterial({ color: 0xffca2e, roughness: 0.30, metalness: 0.06, emissive: 0x664600, emissiveIntensity: 0.45 }),
    eyeBlack: new THREE.MeshStandardMaterial({ color: 0x141016, roughness: 0.12, metalness: 0.2 }),
    eyeHighlight: new THREE.MeshBasicMaterial({ color: 0xffffff }),
    goldTrim: new THREE.MeshStandardMaterial({ color: 0xf4c54e, roughness: 0.24, metalness: 0.85, emissive: 0x4e3206, emissiveIntensity: 0.35 }),
    gingerBread: new THREE.MeshStandardMaterial({ color: 0xc97638, roughness: 0.65, metalness: 0.02, emissive: 0x48240a, emissiveIntensity: 0.38 }),
    caramelBear: new THREE.MeshStandardMaterial({ color: 0xc07b46, roughness: 0.68, metalness: 0.02, emissive: 0x42260e, emissiveIntensity: 0.36 }),
    carrotOrange: new THREE.MeshStandardMaterial({ color: 0xff721c, roughness: 0.42, metalness: 0.04, emissive: 0x5e2200, emissiveIntensity: 0.44 }),
    hollyGreen: new THREE.MeshStandardMaterial({ color: 0x1eb852, roughness: 0.38, metalness: 0.06, emissive: 0x0a421c, emissiveIntensity: 0.40 }),
    hatDark: new THREE.MeshStandardMaterial({ color: 0x242a40, roughness: 0.60, metalness: 0.12, emissive: 0x101422, emissiveIntensity: 0.25 }),
    whiskerDark: new THREE.MeshBasicMaterial({ color: 0x282028 }),
  };
}

/** 添加一对带白色动漫高光的萌系豆豆眼 */
function addAnimeEyes(parent, mats, xDist, y, z, radius = 0.052, eyeMat = mats.eyeBlack) {
  [-1, 1].forEach((side) => {
    const eye = new THREE.Mesh(new THREE.SphereGeometry(radius, 12, 10), eyeMat);
    eye.scale.set(0.88, 1.15, 0.65);
    eye.position.set(side * xDist, y, z);
    parent.add(eye);

    const sparkle = new THREE.Mesh(new THREE.SphereGeometry(radius * 0.34, 8, 8), mats.eyeHighlight);
    sparkle.position.set(side * xDist + 0.014, y + radius * 0.34, z + radius * 0.56);
    parent.add(sparkle);
  });
}

/** 添加一对元气腮红 */
function addRosyCheeks(parent, mats, xDist, y, z, r = 0.068) {
  [-1, 1].forEach((side) => {
    const cheek = new THREE.Mesh(new THREE.SphereGeometry(r, 10, 8), mats.blushPink);
    cheek.scale.set(1.2, 0.72, 0.28);
    cheek.position.set(side * xDist, y, z);
    parent.add(cheek);
  });
}

/** 1. 凯蒂猫风白猫圣诞摆件（标志性宽圆白脸 + 左耳大红蝴蝶结 + 黄色椭圆鼻 + 六根胡须 + 圣诞红裙） */
function createKittyFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '圣诞凯蒂猫';

  // 圆润标志性宽椭圆白头
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.36, 20, 16), mats.whitePlush);
  head.scale.set(1.18, 0.92, 0.94);
  head.position.set(0, 0.44, 0);
  g.add(head);

  // 两只可爱的尖圆小白猫耳
  const earGeo = new THREE.ConeGeometry(0.135, 0.24, 14);
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(earGeo, mats.whitePlush);
    ear.position.set(side * 0.26, 0.72, -0.02);
    ear.rotation.z = -side * 0.36;
    ear.scale.set(1.0, 1.0, 0.78);
    g.add(ear);
  });

  // 左耳上的经典大红蝴蝶结（双鼓结 + 中心圆扣）
  const bowGroup = new THREE.Group();
  bowGroup.position.set(0.24, 0.67, 0.14);
  bowGroup.rotation.set(0.1, -0.25, -0.35);
  const loopGeo = new THREE.SphereGeometry(0.088, 12, 10);
  const bowL = new THREE.Mesh(loopGeo, mats.kittyRed);
  bowL.scale.set(1.15, 0.86, 0.68);
  bowL.position.set(-0.085, 0, 0);
  const bowR = new THREE.Mesh(loopGeo, mats.kittyRed);
  bowR.scale.set(1.15, 0.86, 0.68);
  bowR.position.set(0.085, 0, 0);
  const bowMid = new THREE.Mesh(new THREE.SphereGeometry(0.056, 10, 10), mats.kittyRed);
  bowMid.position.set(0, 0, 0.025);
  bowGroup.add(bowL, bowR, bowMid);
  g.add(bowGroup);

  // 五官：豆豆眼 + 鹅黄椭圆鼻 + 萌系腮红 + 两侧三根胡须
  addAnimeEyes(g, mats, 0.165, 0.43, 0.315, 0.044);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.036, 10, 8), mats.noseYellow);
  nose.scale.set(1.35, 0.85, 0.75);
  nose.position.set(0, 0.365, 0.335);
  g.add(nose);
  addRosyCheeks(g, mats, 0.24, 0.36, 0.275, 0.058);

  const whiskerGeo = new THREE.CylinderGeometry(0.008, 0.008, 0.15, 6);
  whiskerGeo.rotateZ(Math.PI / 2);
  [-1, 1].forEach((side) => {
    [-0.18, 0.0, 0.18].forEach((ang, wi) => {
      const w = new THREE.Mesh(whiskerGeo, mats.whiskerDark);
      w.position.set(side * 0.39, 0.42 - wi * 0.055, 0.16);
      w.rotation.z = side * ang;
      w.rotation.y = -side * 0.35;
      g.add(w);
    });
  });

  // 圣诞红毛绒白边斗篷裙
  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.29, 0.42, 18), mats.kittyRed);
  dress.position.set(0, 0.04, 0);
  g.add(dress);

  const collar = new THREE.Mesh(new THREE.TorusGeometry(0.155, 0.042, 10, 20), mats.whitePlush);
  collar.rotation.x = Math.PI / 2;
  collar.position.set(0, 0.19, 0);
  g.add(collar);

  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.285, 0.042, 10, 24), mats.whitePlush);
  hem.rotation.x = Math.PI / 2;
  hem.position.set(0, -0.155, 0);
  g.add(hem);

  // 可爱的小白手与小白脚
  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.SphereGeometry(0.088, 12, 10), mats.whitePlush);
    arm.scale.set(1.25, 0.85, 0.88);
    arm.position.set(side * 0.25, 0.07, 0.08);
    arm.rotation.z = -side * 0.4;
    g.add(arm);

    const foot = new THREE.Mesh(new THREE.SphereGeometry(0.082, 10, 8), mats.whitePlush);
    foot.scale.set(0.92, 0.72, 1.18);
    foot.position.set(side * 0.11, -0.21, 0.05);
    g.add(foot);
  });

  if (withHook) addGoldenHook(g, mats, 0.82);
  return g;
}

/** 2. 玉桂狗/软萌长耳小白狗摆件（标志性飘逸长垂耳 + 天蓝大眼 + 圣诞红围巾与歪帽） */
function createCinnamonPuppyFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '雪夜长耳小狗';

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.34, 18, 16), mats.whitePlush);
  head.scale.set(1.15, 0.94, 0.95);
  head.position.set(0, 0.42, 0);
  g.add(head);

  // 标志性超可爱长垂耳
  const earGeo = new THREE.SphereGeometry(0.14, 14, 12);
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(earGeo, mats.whitePlush);
    ear.scale.set(2.15, 0.78, 0.58);
    ear.position.set(side * 0.46, 0.34, -0.02);
    ear.rotation.z = -side * 0.42;
    g.add(ear);
  });

  // 天蓝色亮晶晶大眼 + 粉嫩腮红
  addAnimeEyes(g, mats, 0.145, 0.42, 0.30, 0.048, mats.skyBlue);
  addRosyCheeks(g, mats, 0.22, 0.34, 0.26, 0.062);

  // 歪戴小圣诞帽
  const hat = new THREE.Group();
  hat.position.set(-0.10, 0.71, 0.02);
  hat.rotation.z = 0.28;
  const hatCone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.30, 14), mats.kittyRed);
  hatCone.position.y = 0.12;
  const hatBrim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.042, 10, 18), mats.whitePlush);
  hatBrim.rotation.x = Math.PI / 2;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.058, 10, 10), mats.whitePlush);
  pom.position.set(0.04, 0.28, 0);
  hat.add(hatCone, hatBrim, pom);
  g.add(hat);

  // 圆滚滚小白身子 + 红色围巾
  const body = new THREE.Mesh(new THREE.SphereGeometry(0.24, 16, 14), mats.whitePlush);
  body.scale.set(1.0, 1.12, 0.92);
  body.position.set(0, 0.02, 0);
  g.add(body);

  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.18, 0.052, 10, 20), mats.kittyRed);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.17, 0);
  g.add(scarf);

  const scarfEnd = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.20, 0.045), mats.kittyRed);
  scarfEnd.position.set(0.14, 0.06, 0.17);
  scarfEnd.rotation.z = 0.22;
  g.add(scarfEnd);

  if (withHook) addGoldenHook(g, mats, 0.92);
  return g;
}

/** 3. 草莓粉帽萌兔摆件（美乐蒂风粉色兜帽 + 一只微折长兔耳 + 粉红圣诞礼服） */
function createPinkBunnyFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '草莓粉帽萌兔';

  // 粉色软绒兜帽外壳
  const hood = new THREE.Mesh(new THREE.SphereGeometry(0.35, 18, 16), mats.sakuraPink);
  hood.scale.set(1.06, 1.0, 0.98);
  hood.position.set(0, 0.42, -0.02);
  g.add(hood);

  // 露出的奶白圆脸
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.27, 16, 14), mats.whitePlush);
  face.scale.set(1.05, 0.92, 0.72);
  face.position.set(0, 0.40, 0.14);
  g.add(face);

  // 左直右折两只长兔耳
  const earGeo = new THREE.CapsuleGeometry(0.085, 0.26, 8, 12);
  const leftEar = new THREE.Mesh(earGeo, mats.sakuraPink);
  leftEar.position.set(-0.15, 0.84, -0.02);
  leftEar.rotation.z = 0.14;
  g.add(leftEar);

  const rightEar = new THREE.Mesh(earGeo, mats.sakuraPink);
  rightEar.position.set(0.18, 0.76, 0.05);
  rightEar.rotation.set(0.35, 0, -0.68);
  g.add(rightEar);

  // 兜帽旁小白花饰
  const flower = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 10), mats.whitePlush);
  flower.position.set(-0.26, 0.62, 0.18);
  const flowerCore = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), mats.noseYellow);
  flowerCore.position.set(-0.27, 0.62, 0.235);
  g.add(flower, flowerCore);

  addAnimeEyes(g, mats, 0.115, 0.42, 0.31, 0.042);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.028, 8, 8), mats.noseYellow);
  nose.position.set(0, 0.36, 0.335);
  g.add(nose);
  addRosyCheeks(g, mats, 0.18, 0.35, 0.29, 0.048);

  const dress = new THREE.Mesh(new THREE.ConeGeometry(0.27, 0.40, 16), mats.sakuraPink);
  dress.position.set(0, 0.03, 0);
  const hem = new THREE.Mesh(new THREE.TorusGeometry(0.26, 0.038, 8, 20), mats.whitePlush);
  hem.rotation.x = Math.PI / 2;
  hem.position.set(0, -0.15, 0);
  g.add(dress, hem);

  if (withHook) addGoldenHook(g, mats, 0.96);
  return g;
}

/** 4. 萌系圣诞姜饼小人（肉桂饼干色 + 红绿糖果纽扣 + 奶油糖霜领结） */
function createGingerbreadFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '萌系姜饼小人';

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.30, 18, 14), mats.gingerBread);
  head.scale.set(1.08, 0.96, 0.72);
  head.position.set(0, 0.45, 0);
  g.add(head);

  addAnimeEyes(g, mats, 0.115, 0.47, 0.20, 0.040);
  addRosyCheeks(g, mats, 0.18, 0.39, 0.18, 0.050);

  // 白色糖霜微笑弧线
  const smile = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.015, 8, 16, Math.PI), mats.whitePlush);
  smile.rotation.z = Math.PI;
  smile.position.set(0, 0.40, 0.21);
  g.add(smile);

  // 饼干身躯与小手小脚
  const body = new THREE.Mesh(new THREE.CapsuleGeometry(0.20, 0.24, 10, 14), mats.gingerBread);
  body.scale.set(1.05, 1.0, 0.65);
  body.position.set(0, 0.03, 0);
  g.add(body);

  [-1, 1].forEach((side) => {
    const arm = new THREE.Mesh(new THREE.CapsuleGeometry(0.072, 0.14, 8, 10), mats.gingerBread);
    arm.position.set(side * 0.26, 0.11, 0);
    arm.rotation.z = side * 1.15;
    g.add(arm);

    const leg = new THREE.Mesh(new THREE.CapsuleGeometry(0.078, 0.12, 8, 10), mats.gingerBread);
    leg.position.set(side * 0.11, -0.22, 0);
    g.add(leg);
  });

  // 红色蝴蝶结领结 + 红绿双色糖果扣
  const bowTie = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.068, 0.045), mats.kittyRed);
  bowTie.position.set(0, 0.22, 0.14);
  const btn1 = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), mats.kittyRed);
  btn1.position.set(0, 0.08, 0.145);
  const btn2 = new THREE.Mesh(new THREE.SphereGeometry(0.042, 10, 8), mats.hollyGreen);
  btn2.position.set(0, -0.04, 0.145);
  g.add(bowTie, btn1, btn2);

  if (withHook) addGoldenHook(g, mats, 0.78);
  return g;
}

/** 5. 迷你雪人摆件（双层雪球 + 胡萝卜鼻 + 红围巾 + 冬青礼帽） */
function createSnowmanFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '微笑小雪人';

  const bottom = new THREE.Mesh(new THREE.SphereGeometry(0.30, 18, 16), mats.whitePlush);
  bottom.position.set(0, 0.0, 0);
  const head = new THREE.Mesh(new THREE.SphereGeometry(0.24, 18, 16), mats.whitePlush);
  head.position.set(0, 0.42, 0);
  g.add(bottom, head);

  addAnimeEyes(g, mats, 0.095, 0.45, 0.215, 0.034);
  addRosyCheeks(g, mats, 0.145, 0.39, 0.19, 0.044);

  const carrot = new THREE.Mesh(new THREE.ConeGeometry(0.036, 0.15, 10), mats.carrotOrange);
  carrot.rotation.x = Math.PI / 2;
  carrot.position.set(0, 0.40, 0.28);
  g.add(carrot);

  // 温暖红围巾
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.048, 10, 20), mats.kittyRed);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.22, 0);
  const scarfTail = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.22, 0.04), mats.kittyRed);
  scarfTail.position.set(0.14, 0.10, 0.18);
  scarfTail.rotation.z = 0.2;
  g.add(scarf, scarfTail);

  // 迷你黑礼帽 + 红冬青果
  const hatGroup = new THREE.Group();
  hatGroup.position.set(0, 0.63, 0);
  hatGroup.rotation.z = -0.14;
  const brim = new THREE.Mesh(new THREE.CylinderGeometry(0.22, 0.22, 0.035, 16), mats.hatDark);
  const crown = new THREE.Mesh(new THREE.CylinderGeometry(0.14, 0.15, 0.22, 16), mats.hatDark);
  crown.position.y = 0.12;
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.152, 0.154, 0.055, 16), mats.kittyRed);
  band.position.y = 0.05;
  const berry = new THREE.Mesh(new THREE.SphereGeometry(0.032, 8, 8), mats.kittyRed);
  berry.position.set(0.13, 0.06, 0.09);
  hatGroup.add(brim, crown, band, berry);
  g.add(hatGroup);

  if (withHook) addGoldenHook(g, mats, 0.90);
  return g;
}

/** 6. 圣诞帽泰迪小熊摆件（焦糖毛绒小熊 + 奶油吻部 + 圣诞红帽与围巾） */
function createSantaBearFigurine(mats, withHook = true) {
  const g = new THREE.Group();
  g.userData.figurineName = '圣诞帽小熊';

  const head = new THREE.Mesh(new THREE.SphereGeometry(0.32, 18, 16), mats.caramelBear);
  head.scale.set(1.08, 0.96, 0.96);
  head.position.set(0, 0.43, 0);
  g.add(head);

  // 圆滚滚小熊耳
  [-1, 1].forEach((side) => {
    const ear = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), mats.caramelBear);
    ear.position.set(side * 0.26, 0.68, -0.02);
    const inner = new THREE.Mesh(new THREE.SphereGeometry(0.065, 10, 8), mats.creamPlush);
    inner.position.set(side * 0.26, 0.68, 0.055);
    g.add(ear, inner);
  });

  // 奶油小嘴部 + 黑圆鼻
  const muzzle = new THREE.Mesh(new THREE.SphereGeometry(0.115, 12, 10), mats.creamPlush);
  muzzle.scale.set(1.22, 0.92, 0.85);
  muzzle.position.set(0, 0.36, 0.26);
  const nose = new THREE.Mesh(new THREE.SphereGeometry(0.038, 10, 8), mats.eyeBlack);
  nose.scale.set(1.2, 0.85, 0.8);
  nose.position.set(0, 0.40, 0.35);
  g.add(muzzle, nose);

  addAnimeEyes(g, mats, 0.13, 0.47, 0.275, 0.042);
  addRosyCheeks(g, mats, 0.20, 0.37, 0.24, 0.052);

  // 圣诞红帽
  const hat = new THREE.Group();
  hat.position.set(0.05, 0.72, 0);
  hat.rotation.z = -0.22;
  const cone = new THREE.Mesh(new THREE.ConeGeometry(0.17, 0.30, 14), mats.kittyRed);
  cone.position.y = 0.12;
  const brim = new THREE.Mesh(new THREE.TorusGeometry(0.165, 0.04, 10, 18), mats.whitePlush);
  brim.rotation.x = Math.PI / 2;
  const pom = new THREE.Mesh(new THREE.SphereGeometry(0.055, 10, 10), mats.whitePlush);
  pom.position.set(0, 0.28, 0);
  hat.add(cone, brim, pom);
  g.add(hat);

  const body = new THREE.Mesh(new THREE.SphereGeometry(0.25, 16, 14), mats.caramelBear);
  body.scale.set(1.0, 1.12, 0.92);
  body.position.set(0, 0.02, 0);
  const scarf = new THREE.Mesh(new THREE.TorusGeometry(0.185, 0.048, 10, 20), mats.hollyGreen);
  scarf.rotation.x = Math.PI / 2;
  scarf.position.set(0, 0.18, 0);
  g.add(body, scarf);

  if (withHook) addGoldenHook(g, mats, 0.96);
  return g;
}

/** 摆件顶部金色挂环与细挂绳 */
function addGoldenHook(group, mats, yTop) {
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.014, 8, 16), mats.goldTrim);
  ring.position.set(0, yTop, 0);
  group.add(ring);
}

/**
 * 将可爱的 Kitty 猫与圣诞伙伴摆件挂载到圣诞树枝与前排雪地上
 */
export function buildCuteFigurines(scene, treeGroup) {
  const mats = createSharedMaterials();
  const figurinesGroup = new THREE.Group();
  const animatedFigurines = [];

  const builders = [
    createKittyFigurine,
    createCinnamonPuppyFigurine,
    createPinkBunnyFigurine,
    createKittyFigurine, // 提高 Kitty 出现频率，让整体更萌更显眼！
    createSnowmanFigurine,
    createGingerbreadFigurine,
    createSantaBearFigurine,
  ];

  // 1. 挂在圣诞树外层枝头上的 18 个萌系立体摆件
  const hangCount = 18;
  const goldenAngle = 2.3999632;
  for (let i = 0; i < hangCount; i++) {
    const t = (i + 0.3) / hangCount;
    const y = THREE.MathUtils.lerp(1.72, 7.35, t);
    // 避开正下方礼盒，均匀螺旋排布在树冠可见位置
    const ang = i * goldenAngle + 0.35;
    const r = getTreeRadiusAtHeight(y) * 1.07;

    const fig = builders[i % builders.length](mats, true);
    const scale = THREE.MathUtils.lerp(0.46, 0.30, t);
    fig.position.set(Math.sin(ang) * r, y, Math.cos(ang) * r);
    // 面向树外侧，让每个角度旋转都能正面看到可爱小脸
    fig.lookAt(Math.sin(ang) * (r + 5), y, Math.cos(ang) * (r + 5));
    fig.scale.setScalar(scale);
    fig.userData.isFigurine = true;

    figurinesGroup.add(fig);
    animatedFigurines.push({
      obj: fig,
      baseY: y,
      baseRotZ: fig.rotation.z,
      phase: i * 1.17,
      isGround: false,
    });
  }

  treeGroup.add(figurinesGroup);

  // 2. 树底 360° 四周雪地上迎接大家的 6 个大号主角摆件（任何旋转视角都能正面看到萌萌的凯蒂猫和伙伴们！）
  const heroSpecs = [
    { builder: createKittyFigurine, pos: [-2.35, 0.26, 3.25], look: [-4.5, 0.35, 7.5], scale: 0.82 },
    { builder: createCinnamonPuppyFigurine, pos: [2.35, 0.25, 3.20], look: [4.5, 0.35, 7.5], scale: 0.78 },
    { builder: createPinkBunnyFigurine, pos: [3.65, 0.26, -0.35], look: [8.0, 0.35, -0.8], scale: 0.78 },
    { builder: createKittyFigurine, pos: [1.65, 0.26, -3.55], look: [3.5, 0.35, -8.5], scale: 0.80 },
    { builder: createSnowmanFigurine, pos: [-2.10, 0.25, -3.25], look: [-4.8, 0.35, -7.8], scale: 0.78 },
    { builder: createSantaBearFigurine, pos: [-3.65, 0.25, 0.45], look: [-8.0, 0.35, 1.2], scale: 0.78 },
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
      phase: idx * 1.6,
      isGround: true,
    });
  });
  scene.add(heroGroup);

  return { figurinesGroup, heroGroup, animatedFigurines };
}
