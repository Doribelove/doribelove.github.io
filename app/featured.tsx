export const brightProject = {
  id: 'bright',
  name: 'BRIGHT · 双臂真机与仿真',
  category: '具亮计划黑客松',
  image: '/media/bright-towel-fold-poster.jpg',
  alt: 'BRIGHT 双臂机器人在操作台上折叠方巾',
  summary: '在具亮计划黑客松上，我们用 WALL-X 驱动双臂折叠方巾并放入收纳框，把混放的积木按颜色分碗。',
  href: 'https://github.com/Doribelove/Bright-xr',
  simulation: {
    summary: '我为 Isaac Sim 中的 EX001 双臂开发推理接口和任务控制器，接入 WALL-OSS-0.5，让双臂协同对准并插接 USB。',
    href: 'https://github.com/Doribelove/wall-x/tree/main/examples/isaac_sim',
  },
  tags: 'WALL-X · 双臂协作 · 视觉语言动作模型',
};

export const featuredProjects = [
  brightProject,
  {
    id: 'layered-planner',
    name: '三层全局路径规划器',
    category: '移动机器人导航',
    image: '/media/planner-garage-route.png',
    alt: '全局规划器在合成地库通道中生成的路径',
    summary:
      '我在 Nav2 中实现通道选择、增量 D* 搜索与 B 样条优化，为移动机器人生成满足车体通行和转弯约束的路径。',
    href: 'https://github.com/Doribelove/pudu_robot_ws',
    tags: 'ROS 2 / Nav2 · 增量 D* · 三次 B 样条',
  },
  {
    id: 'autolabor',
    name: '净途智行 · 国产无人清扫车系统',
    category: '地平线挑战杯 / J6M + AGX',
    image: '/media/autolabor-airport-vehicle.jpg',
    alt: '净途智行重新装配后的无人清扫车在机场机坪测试',
    summary:
      '我负责整车集成，在机场机坪与滑行道实现异物回收和自主避障。针对厂区通道、地下停车场和商场布局开发覆盖清扫路线，并在校园道路联调导航。',
    href: 'https://github.com/Doribelove/autolabor-robot-nav/tree/robot_j6m_ws',
    tags: 'FAST-LIO / GNSS · Hybrid A* / TEB · BEV · Qwen',
  },
  {
    id: 'drone',
    name: '多旋翼无人机 · 自主导航与视觉抓取',
    category: '飞行平台与自主作业 / 省级一等奖',
    image: '/media/drone-platform-front.jpg',
    alt: '自研四旋翼飞行平台正面，搭载绿色机载支架与前向视觉设备',
    summary:
      '我参与飞行平台设计，集成 PX4、MAVROS 和 Jetson，并带队将目标识别与视觉伺服接入飞控，实现自主导航、空中抓取和定点投放。',
    href: null,
    tags: 'PX4 · MAVROS · Jetson · EGO-Planner · YOLOv8',
  },
  {
    id: 'cube',
    name: '魔方机器人 · 双臂视觉复原',
    category: '机器人竞赛 / 国家级二等奖',
    image: '/media/cube-hardware-overview.jpg',
    alt: '双臂魔方机器人整机与相机、驱动控制模块',
    summary:
      '我用多视角相机识别魔方状态，将 Two-Phase 求解步骤转为双腕转动与夹爪换手动作，驱动双臂复原魔方。项目获中国高校智能机器人创意大赛国家级二等奖。',
    href: 'https://github.com/Doribelove/robot_mofang',
    tags: 'Python · OpenCV · Two-Phase · ODrive · Arduino',
  },
  {
    id: 'huawei',
    name: '不二鸟 · 华为存储杯 MRAG',
    category: '多模态检索问答 / r58',
    image: '/media/vehicle-task-complete.png',
    alt: '净途智行无人车完成清扫任务后的回执与覆盖轨迹',
    summary:
      '我为 PDF 文本、表格和图像建立混合检索，让回答能回到原文查证。在净途智行车端部署本地模型，将自然语言指令转成清扫、覆盖和返航动作。',
    href: 'https://github.com/Doribelove/huawei-storage-cup-mrag',
    tags: 'Python · Transformers · Qwen3-VL · BGE-M3',
  },
  {
    id: 'piper',
    name: 'PiPER · 六轴机械臂按电梯按钮',
    category: '具身操作 / ROS 2',
    image: '/media/piper-gazebo.png',
    alt: 'PiPER ROS 仿真包中的 Gazebo 机械臂场景',
    summary:
      '团队将视觉语言动作模型部署到机器人端侧，结合主相机、腕部相机和关节反馈引导机械臂，在候梯厅按呼梯键，在轿厢内调整姿态并选层。',
    href: 'https://github.com/Doribelove/robot_arm-main',
    tags: 'ROS 2 · VLA · Gazebo · MuJoCo',
  },
];
