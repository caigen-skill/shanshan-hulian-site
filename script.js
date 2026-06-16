const services = [
  {
    title: "家电 / 家居安装维修",
    intro:
      "面向生产制造商、电商平台与零售渠道，提供上门安装、维修、寄修、鉴定与配件一体化服务。",
    points: ["空调", "厨电", "净水", "清洁机器人", "智能家居", "咖啡机"],
    clients: ["小米", "林内", "能率", "博世", "九牧", "恒洁", "京东", "天猫", "抖音"],
    metric: "01",
    label: "家庭场景核心入口",
  },
  {
    title: "3C / 智能设备维修",
    intro:
      "全国六大自营维修中心支撑到店维修、快递取件与寄送修服务，覆盖智能清洁设备、小家电与办公设备。",
    points: ["扫地机器人", "洗地机器人", "吸尘器", "吹风机", "咖啡机", "打印机"],
    clients: ["小米", "科沃斯", "石头", "追觅", "添可", "大疆", "格米莱"],
    metric: "08",
    label: "寄送修中心",
  },
  {
    title: "机器人运维服务",
    intro:
      "为家庭、商用与前沿机器人设备提供部署、安装调试、故障维修、定期巡检、软件升级与 AI 远程支持。",
    points: ["清洁机器人", "酒店机器人", "送餐机器人", "巡检机器人", "无人机", "具身机器人"],
    clients: ["科沃斯", "石头", "追觅", "大疆", "萤石", "穿山甲", "银河通用"],
    metric: "AI",
    label: "未来重点方向",
  },
  {
    title: "延保增值服务",
    intro:
      "围绕大家电、生活电器与 3C 数码产品，提供整机及核心部件延长保修、意外保障和平台定制履约。",
    points: ["整机延保", "核心部件延保", "意外保修", "只换不修", "全保换新", "安装延误补贴"],
    clients: ["天猫", "京东", "拼多多", "九号", "华泰", "人保", "大地", "太保"],
    metric: "04",
    label: "保障产品矩阵",
  },
  {
    title: "家电回收再生服务",
    intro:
      "以线上估价下单、线下上门回收的 O2O 模式，连接电商渠道、生产厂家与 C 端用户。",
    points: ["空调", "冰箱", "洗衣机", "热水器", "扫地机器人", "以旧换新"],
    clients: ["天猫", "京东", "抖音", "三星"],
    metric: "O2O",
    label: "可视化回收链路",
  },
  {
    title: "全屋清洗保洁",
    intro:
      "服务长租公寓、地产物业、餐饮门店、连锁酒店和家庭客户，覆盖维修、清洗与保洁多类场景。",
    points: ["家电清洗", "软装清洗", "水暖清洗", "开荒保洁", "深度保洁", "日常保洁"],
    clients: ["自如", "贝壳", "美团", "高德"],
    metric: "06",
    label: "家居服务延展",
  },
];

const detail = document.querySelector("#serviceDetail");
const tabs = document.querySelectorAll(".service-tab");

function renderService(index) {
  const item = services[index];
  detail.innerHTML = `
    <div>
      <h3>${item.title}</h3>
      <p>${item.intro}</p>
      <div class="service-points">
        ${item.points.map((point) => `<span>${point}</span>`).join("")}
      </div>
    </div>
    <aside class="service-side">
      <div>
        <strong>${item.metric}</strong>
        <p>${item.label}</p>
      </div>
      <div class="client-list" aria-label="合作客户">
        ${item.clients.map((client) => `<span>${client}</span>`).join("")}
      </div>
    </aside>
  `;
}

tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const index = Number(tab.dataset.service);
    tabs.forEach((item) => item.classList.remove("is-active"));
    tab.classList.add("is-active");
    renderService(index);
  });
});

renderService(0);
