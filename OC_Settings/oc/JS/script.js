// 随机素材库
const nameList = ["凌夜", "莉诺尔", "卡修斯", "墨影", "星洛", "艾瑞斯", "苍玄", "芙莉莲"];
const raceList = ["人类", "精灵", "兽人", "魔族", "半妖", "机械体", "神明", "龙族", "人鱼"];
const genderList = ["男", "女", "无性别", "跨性别", "其他"];
const hairColorList = ["银白", "渐变粉蓝", "墨绿", "酒红", "浅金", "星空黑", "彩虹色", "纯白"];
const eyeColorList = ["猩红", "金色竖瞳", "异瞳（蓝+紫）", "祖母绿", "冰蓝", "琥珀色", "纯黑", "荧光粉"];
const featureList = ["左脸疤痕", "机械义肢", "兽耳", "角上镶嵌宝石", "背后黑色翅膀", "额头符文", "白发红眸"];
const personalityList = ["高冷傲娇", "温柔腹黑", "热血冲动", "沉稳内敛", "古灵精怪", "病娇偏执", "慵懒随性"];
const abilityList = ["火", "水", "风", "雷", "土", "光", "暗", "空间", "时间", "精神", "无属性"];
const skillList = ["剑术", "空间魔法", "黑客技术", "厨艺", "炼金术", "治愈魔法", "暗杀术", "音律控场"];
const weaknessList = ["怕水", "情感缺失", "物理攻击弱", "阳光过敏", "依赖魔力石", "晕高", "心软"];
const factionList = ["中立善良", "守序正义", "混沌邪恶", "绝对中立", "守序邪恶", "混沌善良"];
const backgroundList = [
  "被遗弃的魔族孤儿，在人类小镇长大",
  "精灵族的末代祭司，背负着复兴族群的使命",
  "机械体战士，拥有自我意识后逃离了制造工厂",
  "龙族与人类的混血，被两方族群排斥",
  "普通高中生，意外获得了魔法能力"
];
const relationshipList = [
  "挚友-人类剑士林；宿敌-魔族亲王卡伦",
  "导师-精灵长老雅娜；宠物-灵猫小白",
  "搭档-机械师艾米；仇人-制造自己的博士",
  "家人-龙族母亲；恩人-人类冒险家雷克",
  "同学-魔法少女莉莉；对手-校草魔法师凯恩"
];

// 全局变量
let currentOCId = null;
let renameOCId = null;

// 通知函数
function showNotification(message, type = 'success') {
  const notification = document.getElementById('notification');
  notification.textContent = message;
  notification.className = `notification ${type} show`;
  
  // 3秒后自动隐藏
  setTimeout(() => {
    notification.classList.remove('show');
  }, 3000);
}

// 预设模板数据
const ocTemplates = [
  {
    id: 'template1',
    name: '经典冒险者',
    description: '标准的奇幻世界冒险者设定',
    data: {
      name: '',
      race: '人类',
      gender: '男',
      age: '20',
      height: '175',
      hairColor: '深棕',
      eyeColor: '蓝色',
      feature: '右脸颊刀疤',
      personality: '热血正义',
      ability: '风',
      skill: '剑术',
      weakness: '冲动',
      faction: '守序正义',
      background: '从小梦想成为冒险者，16岁离开家乡开始冒险生涯',
      relationship: '师父-退休冒险者老约翰；伙伴-精灵弓箭手艾拉'
    }
  },
  {
    id: 'template2',
    name: '神秘魔法师',
    description: '拥有强大魔法力量的神秘法师',
    data: {
      name: '',
      race: '精灵',
      gender: '女',
      age: '150',
      height: '168',
      hairColor: '银白',
      eyeColor: '紫色',
      feature: '额头魔法符文',
      personality: '沉稳神秘',
      ability: '光',
      skill: '治愈魔法',
      weakness: '物理攻击',
      faction: '中立善良',
      background: '出生于古老的魔法家族，自幼学习魔法',
      relationship: '家族-精灵族长老；宠物-魔法猫露娜'
    }
  },
  {
    id: 'template3',
    name: '机械战士',
    description: '高科技机械改造的战士',
    data: {
      name: '',
      race: '机械体',
      gender: '无性别',
      age: '5',
      height: '185',
      hairColor: '金属银',
      eyeColor: '红色电子眼',
      feature: '机械义肢',
      personality: '冷静理性',
      ability: '无属性',
      skill: '黑客技术',
      weakness: '电磁干扰',
      faction: '绝对中立',
      background: '由军方研发的战斗机械，后获得自我意识逃离',
      relationship: '创造者-博士瑞秋；对手-军方追捕者'
    }
  },
  {
    id: 'template4',
    name: '暗黑刺客',
    description: '生活在阴影中的致命刺客',
    data: {
      name: '',
      race: '半妖',
      gender: '男',
      age: '35',
      height: '172',
      hairColor: '黑色',
      eyeColor: '金色竖瞳',
      feature: '背后黑色翅膀',
      personality: '冷酷无情',
      ability: '暗',
      skill: '暗杀术',
      weakness: '阳光',
      faction: '混沌邪恶',
      background: '从小被刺客组织收养，成为顶尖杀手',
      relationship: '雇主-神秘组织；宿敌-光明骑士团'
    }
  }
];

// 初始化页面
window.onload = function() {
  renderOCList();
  
  // 设置默认导航激活状态
  document.querySelectorAll("nav a").forEach(link => link.classList.remove("active"));
  document.querySelector("nav a[onclick*='showGenerateView']").classList.add("active");
  
  // 添加表单实时更新功能
  addFormRealTimeUpdate();
  
  // 初始化滚动动画
  initScrollAnimations();
  
  // 为页面元素添加初始动画
  addInitialAnimations();
};

// 初始化滚动动画
function initScrollAnimations() {
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animated');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);
  
  // 观察需要动画的元素
  document.querySelectorAll('.param-group, .oc-info-section, .template-item, .oc-list-item').forEach(el => {
    observer.observe(el);
  });
}

// 添加初始动画
function addInitialAnimations() {
  // 为表单组添加动画
  document.querySelectorAll('.param-group').forEach((group, index) => {
    group.classList.add('slide-in-left', `delay-${index * 100}`);
  });
  
  // 为OC信息部分添加动画
  document.querySelectorAll('.oc-info-section').forEach((section, index) => {
    section.classList.add('slide-in-right', `delay-${index * 100}`);
  });
  
  // 为模板项添加动画
  document.querySelectorAll('.template-item').forEach((item, index) => {
    item.classList.add('fade-in', `delay-${index * 100}`);
  });
}

// 添加表单实时更新功能
function addFormRealTimeUpdate() {
  // 获取所有表单元素
  const formElements = document.querySelectorAll(".param-panel input, .param-panel select, .param-panel textarea");
  
  // 为每个表单元素添加change事件监听器
  formElements.forEach(element => {
    element.addEventListener("change", updateOC);
    
    // 为文本输入框添加input事件监听器，实现更实时的更新
    if (element.type === "text" || element.type === "number" || element.tagName === "TEXTAREA") {
      element.addEventListener("input", updateOC);
    }
  });
}

// 视图切换：显示生成设定视图
function showGenerateView() {
  document.getElementById("generateView").classList.add("active");
  document.getElementById("ocListView").classList.remove("active");
  // 编辑状态下启用覆盖保存按钮
  document.getElementById("coverBtn").disabled = !currentOCId;
  
  // 更新导航栏激活状态
  document.querySelectorAll("nav a").forEach(link => link.classList.remove("active"));
  document.querySelector("nav a[onclick*='showGenerateView']").classList.add("active");
}

// 视图切换：显示OC列表视图
function showOCListView() {
  document.getElementById("generateView").classList.remove("active");
  document.getElementById("ocListView").classList.add("active");
  renderOCList();
  
  // 更新导航栏激活状态
  document.querySelectorAll("nav a").forEach(link => link.classList.remove("active"));
  document.querySelector("nav a[onclick*='showOCListView']").classList.add("active");
}

// 视图切换：显示模板库视图
function showTemplateView() {
  document.getElementById("generateView").classList.remove("active");
  document.getElementById("ocListView").classList.remove("active");
  document.getElementById("templateView").classList.add("active");
  renderTemplateList();
  
  // 更新导航栏激活状态
  document.querySelectorAll("nav a").forEach(link => link.classList.remove("active"));
  document.querySelector("nav a[onclick*='showTemplateView']").classList.add("active");
}

// 渲染模板列表
function renderTemplateList() {
  const templateList = ocTemplates;
  const listEl = document.getElementById("templateList");
  
  // 清空列表
  listEl.innerHTML = "";

  // 遍历生成模板项
  templateList.forEach(template => {
    const itemEl = document.createElement("div");
    itemEl.className = "template-item";
    itemEl.innerHTML = `
      <h3>${template.name}</h3>
      <p class="template-item-desc">${template.description}</p>
      <button class="template-apply-btn" onclick="applyTemplate('${template.id}')">应用模板</button>
    `;
    listEl.appendChild(itemEl);
  });
}

// 应用模板
function applyTemplate(templateId) {
  const template = ocTemplates.find(t => t.id === templateId);
  if (!template) return;

  // 填充表单
  for (const [key, value] of Object.entries(template.data)) {
    const element = document.getElementById(key);
    if (element) {
      element.value = value;
    }
  }

  // 更新展示卡片
  updateOC();
  
  // 切换到生成视图
  showGenerateView();
}

// 获取所有OC存档
function getOCList() {
  const ocStr = localStorage.getItem("ocList");
  return ocStr ? JSON.parse(ocStr) : [];
}

// 渲染OC列表
function renderOCList() {
  const ocList = getOCList();
  const listEl = document.getElementById("ocList");
  
  // 清空列表
  listEl.innerHTML = "";

  // 无存档时显示提示
  if (ocList.length === 0) {
    listEl.innerHTML = '<div class="empty-tip">暂无OC存档，快去创建吧！</div>';
    return;
  }

  // 按创建时间排序（最新的在前面）
  ocList.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
  
  // 遍历生成列表项
  ocList.forEach(oc => {
    const itemEl = document.createElement("div");
    itemEl.className = "oc-list-item";
    itemEl.innerHTML = `
      <div class="oc-list-info">
        <h3>${oc.name || "未命名OC"}</h3>
        <p>种族：${oc.race} | 能力属性：${oc.ability}</p>
        <p class="oc-list-date">创建时间：${new Date(oc.createdAt).toLocaleString('zh-CN')}</p>
      </div>
      <div class="oc-list-actions">
        <button class="oc-list-btn" onclick="editOC('${oc.id}')">编辑</button>
        <button class="oc-list-btn" onclick="showRenameModal('${oc.id}')">重命名</button>
        <button class="oc-list-btn reset" onclick="deleteOC('${oc.id}')">删除</button>
      </div>
    `;
    listEl.appendChild(itemEl);
  });
}

// 随机生成OC设定
function generateOC() {
  const generateBtn = document.querySelector("button[onclick='generateOC()']");
  
  // 添加加载状态
  generateBtn.disabled = true;
  generateBtn.classList.add('loading');
  
  // 模拟生成过程延迟
  setTimeout(() => {
    const randomName = nameList[Math.floor(Math.random() * nameList.length)];
    const randomRace = raceList[Math.floor(Math.random() * raceList.length)];
    const randomGender = genderList[Math.floor(Math.random() * genderList.length)];
    const randomAge = Math.floor(Math.random() * 500) + 10;
    const randomHeight = Math.floor(Math.random() * 200) + 100;
    const randomHair = hairColorList[Math.floor(Math.random() * hairColorList.length)];
    const randomEye = eyeColorList[Math.floor(Math.random() * eyeColorList.length)];
    const randomFeature = featureList[Math.floor(Math.random() * featureList.length)];
    const randomPersonality = personalityList[Math.floor(Math.random() * personalityList.length)];
    const randomAbility = abilityList[Math.floor(Math.random() * abilityList.length)];
    const randomSkill = skillList[Math.floor(Math.random() * skillList.length)];
    const randomWeakness = weaknessList[Math.floor(Math.random() * weaknessList.length)];
    const randomFaction = factionList[Math.floor(Math.random() * factionList.length)];
    const randomBackground = backgroundList[Math.floor(Math.random() * backgroundList.length)];
    const randomRelationship = relationshipList[Math.floor(Math.random() * relationshipList.length)];

    // 填充表单
    document.getElementById("name").value = randomName;
    document.getElementById("race").value = randomRace;
    document.getElementById("gender").value = randomGender;
    document.getElementById("age").value = randomAge;
    document.getElementById("height").value = randomHeight;
    document.getElementById("hairColor").value = randomHair;
    document.getElementById("eyeColor").value = randomEye;
    document.getElementById("feature").value = randomFeature;
    document.getElementById("personality").value = randomPersonality;
    document.getElementById("ability").value = randomAbility;
    document.getElementById("skill").value = randomSkill;
    document.getElementById("weakness").value = randomWeakness;
    document.getElementById("faction").value = randomFaction;
    document.getElementById("background").value = randomBackground;
    document.getElementById("relationship").value = randomRelationship;

    // 更新展示卡片
    updateOC();
    
    // 移除加载状态
    generateBtn.disabled = false;
    generateBtn.classList.remove('loading');
    
    // 显示生成成功通知
    showNotification("OC设定已随机生成！");
  }, 800); // 延迟800毫秒，让用户看到加载动画
}

// 更新自定义OC设定
function updateOC() {
  // 获取OC卡片元素
  const ocCard = document.getElementById("ocCard");
  
  // 添加动画类
  ocCard.classList.add("updating");
  
  // 获取表单数据
  const name = document.getElementById("name").value || "未命名";
  const race = document.getElementById("race").value;
  const gender = document.getElementById("gender").value;
  const age = document.getElementById("age").value || "未知";
  const height = document.getElementById("height").value || "未知";
  const hairColor = document.getElementById("hairColor").value || "待填写";
  const eyeColor = document.getElementById("eyeColor").value || "待填写";
  const feature = document.getElementById("feature").value || "待填写";
  const personality = document.getElementById("personality").value || "待填写";
  const ability = document.getElementById("ability").value;
  const skill = document.getElementById("skill").value || "待填写";
  const weakness = document.getElementById("weakness").value || "待填写";
  const faction = document.getElementById("faction").value;
  const background = document.getElementById("background").value || "待填写";
  const relationship = document.getElementById("relationship").value || "待填写";

  // 更新卡片标题
  document.getElementById("ocName").innerText = name;

  // 更新卡片内容
  const content = `
    <div class="oc-info-section">
      <h4>基础信息</h4>
      <p><strong>姓名：</strong>${name}</p>
      <p><strong>种族：</strong>${race}</p>
      <p><strong>性别：</strong>${gender}</p>
      <p><strong>年龄：</strong>${age}岁</p>
      <p><strong>身高：</strong>${height}cm</p>
    </div>
    <div class="oc-info-section">
      <h4>外貌特征</h4>
      <p><strong>发色：</strong>${hairColor}</p>
      <p><strong>瞳色：</strong>${eyeColor}</p>
      <p><strong>标志性特征：</strong>${feature}</p>
    </div>
    <div class="oc-info-section">
      <h4>性格与能力</h4>
      <p><strong>性格：</strong>${personality}</p>
      <p><strong>能力属性：</strong>${ability}</p>
      <p><strong>擅长技能：</strong>${skill}</p>
      <p><strong>弱点/缺陷：</strong>${weakness}</p>
    </div>
    <div class="oc-info-section">
      <h4>背景与关系</h4>
      <p><strong>阵营立场：</strong>${faction}</p>
      <p><strong>背景故事：</strong>${background}</p>
      <p><strong>人际关系：</strong>${relationship}</p>
    </div>
  `;
  constument.getElementById("ocContent").innerHTML = content;
  
  // 移除动画类
  setTimeout(() => {
    ocCard.classList.remove("updating");
  }, 600); // 与动画时长一致
}

// 保存为新OC
function saveAsNewOC() {
  const ocData = {
    id: Date.now().toString(), // 用时间戳作为唯一ID
    name: document.getElementById("name").value,
    race: document.getElementById("race").value,
    gender: document.getElementById("gender").value,
    age: document.getElementById("age").value,
    height: document.getElementById("height").value,
    hairColor: document.getElementById("hairColor").value,
    eyeColor: document.getElementById("eyeColor").value,
    feature: document.getElementById("feature").value,
    personality: document.getElementById("personality").value,
    ability: document.getElementById("ability").value,
    skill: document.getElementById("skill").value,
    weakness: document.getElementById("weakness").value,
    faction: document.getElementById("faction").value,
    background: document.getElementById("background").value,
    relationship: document.getElementById("relationship").value,
    createdAt: new Date().toISOString() // 添加创建时间
  };

  // 获取现有列表并添加新OC
  const ocList = getOCList();
  ocList.push(ocData);
  localStorage.setItem("ocList", JSON.stringify(ocList));

  showNotification("新OC已成功保存！");
  renderOCList();
}

// 覆盖保存OC
function saveCoverOC() {
  if (!currentOCId) return;
  
  if (!confirm("确定要覆盖当前OC的存档吗？覆盖后原数据将被替换！")) return;

  // 获取原有OC数据以保留创建时间
  const ocList = getOCList();
  const oldOC = ocList.find(item => item.id === currentOCId);
  
  const ocData = {
    id: currentOCId,
    name: document.getElementById("name").value,
    race: document.getElementById("race").value,
    gender: document.getElementById("gender").value,
    age: document.getElementById("age").value,
    height: document.getElementById("height").value,
    hairColor: document.getElementById("hairColor").value,
    eyeColor: document.getElementById("eyeColor").value,
    feature: document.getElementById("feature").value,
    personality: document.getElementById("personality").value,
    ability: document.getElementById("ability").value,
    skill: document.getElementById("skill").value,
    weakness: document.getElementById("weakness").value,
    faction: document.getElementById("faction").value,
    background: document.getElementById("background").value,
    relationship: document.getElementById("relationship").value,
    createdAt: oldOC?.createdAt || new Date().toISOString() // 保留原创建时间，如无则使用当前时间
  };

  // 替换原有OC数据
  let ocList = getOCList();
  ocList = ocList.map(item => item.id === currentOCId ? ocData : item);
  localStorage.setItem("ocList", JSON.stringify(ocList));

  showNotification("OC已成功覆盖保存！");
  renderOCList();
}

// 编辑OC
function editOC(ocId) {
  const ocList = getOCList();
  const oc = ocList.find(item => item.id === ocId);
  if (!oc) return;

  // 填充表单
  document.getElementById("name").value = oc.name || "";
  document.getElementById("race").value = oc.race || "人类";
  document.getElementById("gender").value = oc.gender || "男";
  document.getElementById("age").value = oc.age || 18;
  document.getElementById("height").value = oc.height || 170;
  document.getElementById("hairColor").value = oc.hairColor || "";
  document.getElementById("eyeColor").value = oc.eyeColor || "";
  document.getElementById("feature").value = oc.feature || "";
  document.getElementById("personality").value = oc.personality || "";
  document.getElementById("ability").value = oc.ability || "火";
  document.getElementById("skill").value = oc.skill || "";
  document.getElementById("weakness").value = oc.weakness || "";
  document.getElementById("faction").value = oc.faction || "中立善良";
  document.getElementById("background").value = oc.background || "";
  document.getElementById("relationship").value = oc.relationship || "";

  // 更新展示卡片并切换视图
  updateOC();
  currentOCId = ocId;
  showGenerateView();
}

// 显示重命名弹窗
function showRenameModal(ocId) {
  const ocList = getOCList();
  const oc = ocList.find(item => item.id === ocId);
  if (!oc) return;

  renameOCId = ocId;
  document.getElementById("newName").value = oc.name || "";
  document.getElementById("renameModal").style.display = "block";
}

// 关闭重命名弹窗
function closeRenameModal() {
  document.getElementById("renameModal").style.display = "none";
  renameOCId = null;
}

// 确认重命名
function confirmRename() {
  if (!renameOCId) return;

  const newName = document.getElementById("newName").value.trim();
  if (!newName) {
    showNotification("请输入有效的OC名称！", "error");
    return;
  }

  let ocList = getOCList();
  ocList = ocList.map(item => {
    if (item.id === renameOCId) {
      item.name = newName;
    }
    return item;
  });

  localStorage.setItem("ocList", JSON.stringify(ocList));
  closeRenameModal();
  renderOCList();
  showNotification("OC重命名成功！");
}

// 删除OC
function deleteOC(ocId) {
  if (!confirm("确定要删除这个OC吗？删除后无法恢复！")) return;

  let ocList = getOCList();
  ocList = ocList.filter(item => item.id !== ocId);
  localStorage.setItem("ocList", JSON.stringify(ocList));

  // 如果删除的是当前编辑的OC，清空ID并禁用覆盖按钮
  if (ocId === currentOCId) {
    currentOCId = null;
    document.getElementById("coverBtn").disabled = true;
  }

  renderOCList();
}

// 重置设定
function resetOC(showConfirm = true) {
  if (showConfirm && !confirm("确定要重置所有设定吗？")) return;
  
  document.getElementById("name").value = "";
  document.getElementById("race").value = "人类";
  document.getElementById("gender").value = "男";
  document.getElementById("age").value = 18;
  document.getElementById("height").value = 170;
  document.getElementById("hairColor").value = "";
  document.getElementById("eyeColor").value = "";
  document.getElementById("feature").value = "";
  document.getElementById("personality").value = "";
  document.getElementById("ability").value = "火";
  document.getElementById("skill").value = "";
  document.getElementById("weakness").value = "";
  document.getElementById("faction").value = "中立善良";
  document.getElementById("background").value = "";
  document.getElementById("relationship").value = "";
  
  updateOC();
}

// 导出OC为文本
function exportOCAsText() {
  const name = document.getElementById("name").value || "未命名";
  const race = document.getElementById("race").value;
  const gender = document.getElementById("gender").value;
  const age = document.getElementById("age").value || "未知";
  const height = document.getElementById("height").value || "未知";
  const hairColor = document.getElementById("hairColor").value || "待填写";
  const eyeColor = document.getElementById("eyeColor").value || "待填写";
  const feature = document.getElementById("feature").value || "待填写";
  const personality = document.getElementById("personality").value || "待填写";
  const ability = document.getElementById("ability").value;
  const skill = document.getElementById("skill").value || "待填写";
  const weakness = document.getElementById("weakness").value || "待填写";
  const faction = document.getElementById("faction").value;
  const background = document.getElementById("background").value || "待填写";
  const relationship = document.getElementById("relationship").value || "待填写";

  // 拼接文本内容
  const textContent = `
【OC设定档案】
姓名：${name}
种族：${race}
性别：${gender}
年龄：${age}岁
身高：${height}cm

【外貌特征】
发色：${hairColor}
瞳色：${eyeColor}
标志性特征：${feature}

【性格与能力】
性格：${personality}
能力属性：${ability}
擅长技能：${skill}
弱点/缺陷：${weakness}

【背景与关系】
阵营立场：${faction}
背景故事：${background}
人际关系：${relationship}
  `.trim();

  // 创建下载链接
  const blob = new Blob([textContent], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${name || "未命名OC"}_设定档案.txt`;
  a.click();
  URL.revokeObjectURL(url);
}

// 导出OC为图片
function exportOCAsImage() {
  const ocCard = document.getElementById("ocCard");
  // 使用html2canvas将OC卡片转为canvas
  html2canvas(ocCard, {
    scale: 2, // 提高分辨率
    useCORS: true,
    backgroundColor: null
  }).then(canvas => {
    // 创建下载链接
    const imgUrl = canvas.toDataURL("image/png");
    const a = document.createElement("a");
    a.href = imgUrl;
    const name = document.getElementById("name").value || "未命名OC";
    a.download = `${name}_设定卡片.png`;
    a.click();
  });
}

// 点击弹窗外部关闭
window.onclick = function(event) {
  const modal = document.getElementById("renameModal");
  if (event.target === modal) {
    closeRenameModal();
  }
};

// 添加滚动事件监听器，用于header样式变化
window.addEventListener('scroll', function() {
  const header = document.querySelector('header');
  if (window.scrollY > 50) {
    header.classList.add('scrolled');
  } else {
    header.classList.remove('scrolled');
  }
});