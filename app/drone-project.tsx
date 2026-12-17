import Image from 'next/image';
import GripperViews from './drone-gripper-views';
import styles from './drone-project.module.css';

const graspClips = [
  {
    file: 'attempts',
    width: 640,
    height: 480,
    title: '对准与夹空',
    caption: '夹爪多次在玩偶上方合拢，升起时玩偶仍在桌面。',
  },
  {
    file: 'transfer',
    width: 896,
    height: 672,
    title: '抓取与投放',
    caption: '约第 25 秒，夹爪提起企鹅玩偶，随后将它放入蓝色收纳篮。',
  },
];

function GripperStudy() {
  return (
    <section id="drone-gripper" className={styles.gripper} aria-labelledby="gripper-title">
      <h3 id="gripper-title" className="demo-section-title">双舵机夹爪 · 空中抓取结构复建</h3>
      <div className={styles.assembly}>
        <GripperViews />
        <div className={styles.notes}>
          <h4>四旋翼与机腹夹爪</h4>
          <p>
            参考 AirVLA 实拍重建四旋翼与双舵机夹爪。左右舵机各带动一片宽夹指，模型中两指尖的间距从张开时的 106 mm 收至约 4 mm。
          </p>
          <p>
            电机中心距 260 × 190 mm，三叶桨直径 180 mm，取自{' '}
            <a href="https://docs.modalai.com/starling-2-max-datasheet/" target="_blank" rel="noreferrer">Starling 2 Max 规格表</a>。
            夹爪尺寸按画面比例估算。
          </p>
          <a className={styles.package} href="/drone-grip/gripper-solidworks.zip" download>
            <span>SolidWorks 2026<small>张开与合拢装配体 · 配套零件</small></span>
            <span className="mono">ZIP ↓</span>
          </a>
          <div className={styles.files}>
            <a href="https://github.com/Doribelove/doribelove.github.io/blob/main/public/drone-grip/gripper.stl" target="_blank" rel="noreferrer">3D 旋转 ↗</a>
            <a href="/drone-grip/gripper.step" download>STEP ↓</a>
            <a href="/drone-grip/gripper.glb" download>GLB ↓</a>
            <a href="https://github.com/Doribelove/doribelove.github.io/tree/main/public/drone-grip" target="_blank" rel="noreferrer">设计说明 ↗</a>
          </div>
        </div>
      </div>
      <h4>AirVLA · 抓取参考实拍</h4>
      <div className={`work-gallery ${styles.clips}`}>
        {graspClips.map(({ file, width, height, title, caption }) => (
          <figure className="work-video" key={file}>
            <video
              controls
              playsInline
              preload="none"
              width={width}
              height={height}
              poster={`/drone-grip/${file}.jpg`}
              aria-label={`AirVLA 参考实拍 · ${title}`}
            >
              <source src={`/drone-grip/${file}.mp4`} type="video/mp4" />
              <track kind="captions" src={`/drone-grip/${file}.vtt`} srcLang="zh" label="中文画面说明" />
              <a href={`/drone-grip/${file}.mp4`}>打开{title}视频</a>
            </video>
            <figcaption>
              <strong>{title}</strong>
              <a href={`/drone-grip/${file}.mp4`} download aria-label={`下载${title}视频`}>下载视频 ↓</a>
              <p>{caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>
      <p className={styles.credit}>
        两段视频均节选、裁剪自 Johnathan Tucker 等人（斯坦福大学、Physical Intelligence）的{' '}
        <a href="https://airvla.github.io/" target="_blank" rel="noreferrer">AirVLA</a>{' '}
        <a href="https://airvla.github.io/video/tasks/comp_success.mp4" target="_blank" rel="noreferrer">原始演示</a>，按 <a href="https://creativecommons.org/licenses/by-sa/4.0/" rel="license">CC BY-SA 4.0</a> 分享。
      </p>
    </section>
  );
}

export default function DroneProject() {
  return (
    <section className="work-section" id="drone" aria-labelledby="drone-title">
      <div className="work-heading">
        <h2 id="drone-title">多旋翼无人机 · 自主导航与视觉抓取</h2>
        <p>PX4 / MAVROS / ROS · NVIDIA Jetson · EGO-Planner / YOLOv8 / 视觉伺服</p>
      </div>
      <p className="work-lead">
        自研四旋翼飞行平台，连接机载感知、轨迹规划与末端执行机构，
        完成障碍环境下的自主导航、柱面 QR 码识别、目标靠近、机械抓取与定点投放。
        获 2024 年第四届四川省大学生未来飞行器挑战赛实践类一等奖，
        并完成电子科技大学“科研育人”翱翔计划优秀 A 结题。
      </p>
      <nav className="project-links" aria-label="无人机项目内容">
        <a href="#drone-field">室内试飞 ↓</a>
        <a href="#drone-gripper">双舵机夹爪与模型 ↓</a>
        <a href="#drone-simulation">导航仿真 ↓</a>
      </nav>
      <h3 className="demo-section-title">实物平台</h3>
      <figure className="work-photo">
        <Image
          unoptimized
          src="/media/drone-platform-front.jpg"
          alt="自研四旋翼飞行平台正面，搭载绿色机载支架与前向视觉设备"
          width={4080}
          height={3060}
          loading="lazy"
        />
        <figcaption>自研四旋翼平台搭载飞控、机载计算机和前向视觉设备。</figcaption>
      </figure>
      <div className={`work-gallery three ${styles.gallery}`}>
        <figure className="work-photo">
          <div className={styles.photoFrame}>
            <Image
              unoptimized
              src="/media/drone-flight-controller.jpg"
              alt="CUAV V5+ 飞控与机载模块的结构集成近景"
              width={4624}
              height={3468}
              loading="lazy"
            />
          </div>
          <figcaption>CUAV V5+ 飞控与机载模块的结构集成。</figcaption>
        </figure>
        <figure className="work-photo">
          <div className={styles.photoFrame}>
            <Image
              unoptimized
              src="/media/drone-outdoor-platform.jpg"
              alt="户外多旋翼平台与前向视觉组件"
              width={1078}
              height={786}
              loading="lazy"
            />
          </div>
          <figcaption>户外多旋翼平台与前向视觉组件。</figcaption>
        </figure>
        <figure className="work-photo">
          <div className={styles.photoFrame}>
            <Image
              unoptimized
              src="/media/drone-ground-station.jpg"
              alt="户外调试中的地面站、遥控器与多旋翼平台"
              width={3468}
              height={4624}
              loading="lazy"
            />
          </div>
          <figcaption>地面站、遥控器与多旋翼平台的户外调试。</figcaption>
        </figure>
      </div>
      <div className="work-gallery">
        <div className="work-text-card">
          <h3>平台设计与系统集成</h3>
          <p><strong>飞行平台项目副队长 · 2022.04–2024.09</strong></p>
          <p>
            主导机架结构、动力套件与电池方案设计，完成装配、调试和试飞。
            基于 PX4 完成电控集成与参数调优，通过 MAVROS 连接飞控与 Jetson，
            在 ROS 中组织感知数据和控制指令，完成建图、定位、巡线及双机交互联调。
          </p>
        </div>
        <div className="work-text-card">
          <h3>自主规划与视觉抓取</h3>
          <p><strong>自主抓取项目队长 · 2024.08–2024.10</strong></p>
          <p>
            修改并部署 EGO-Planner，结合 YOLOv8 目标检测完成在线轨迹规划。
            通过视觉伺服引导无人机识别柱面 QR 码并靠近目标，
            设计机械舵机抓取结构与投放逻辑，联动飞控、机载计算和末端机构完成自主作业。
          </p>
        </div>
      </div>
      <h3 className="demo-section-title" id="drone-field">室内实机 · 三角形标记与悬停</h3>
      <figure className={`work-video ${styles.flightVideo}`}>
        <video controls playsInline preload="none" width={720} height={1280} poster="/media/drone-indoor-visual-flight-poster.jpg" aria-label="无人机实机测试：三角形目标识别、悬停与位置调整">
          <source src="/media/drone-indoor-visual-flight.mp4" type="video/mp4" />
          <track kind="captions" src="/media/drone-indoor-visual-flight-zh.vtt" srcLang="zh" label="中文说明" />
          浏览器不支持视频播放，请使用下方视频链接。
        </video>
        <figcaption>
          无人机在红色三角形标记上方悬停并调整位置。
          <a href="/media/drone-indoor-visual-flight.mp4" download>下载视频 ↗</a>
        </figcaption>
      </figure>
      <GripperStudy />
      <h3 className="demo-section-title" id="drone-simulation">视觉导航仿真</h3>
      <p className="work-lead">
        在 ROS / RflySim 中组织视觉导航任务，根据前视相机与深度信息计算门框中心航点，
        通过下视相机识别地面 ArUco 与 H 形标记。视频展示起飞、穿越门框和地面标记识别。
      </p>
      <figure className="work-video">
        <video controls playsInline preload="none" poster="/media/drone-simulation-poster.jpg" aria-label="无人机视觉导航仿真：起飞、穿越门框与地面标记识别">
          <source src="/media/drone-simulation.mp4" type="video/mp4" />
          <track kind="captions" src="/media/drone-simulation-zh.vtt" srcLang="zh" label="中文说明" />
          浏览器不支持视频播放，请使用下方视频链接。
        </video>
        <figcaption>
          ROS / RflySim 中的起飞、穿越门框与地面标记识别。
          <a href="/media/drone-simulation.mp4" download>下载视频 ↗</a>
        </figcaption>
      </figure>
    </section>
  );
}
