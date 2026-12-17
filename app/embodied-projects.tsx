import Image from 'next/image';
import { brightProject, piperProject } from './featured';

export default function PiperProject() {
  return (
    <section className="work-section" id={piperProject.id} aria-labelledby="piper-title">
      <div className="work-heading" id="embodied">
        <h2 id="piper-title">{piperProject.name}</h2>
        <p>ROS 2 · 视觉语言动作模型 · Gazebo / MuJoCo</p>
      </div>
      <p className="work-lead">
        团队用 PiPER 在候梯厅按下呼梯键、点亮指示灯，进入轿厢后调整末端姿态，按下楼层键。
        通过 ROS 2 采集主相机、腕部相机与关节反馈，将观测和语言指令送入视觉语言动作模型（VLA），
        再将返回的动作序列转换为关节指令。
      </p>
      <figure className="work-photo">
        <Image
          src="/media/piper-gazebo.png"
          alt="Gazebo 的灰色网格上，六轴 PiPER 机械臂向前伸出夹爪"
          width={1559}
          height={914}
          unoptimized
        />
        <figcaption>
          PiPER ROS 仿真包的 Gazebo 场景。{' '}
          <a href="https://github.com/Doribelove/robot_arm-main/blob/18509b1e326da5e489ce491f70c97e2a73b0a9c4/piper_ros/asserts/pictures/piper_gazebo.png" target="_blank" rel="noreferrer">仓库原图</a>
          {' · '}<a href="/media/piper-gazebo-license.txt" target="_blank" rel="noreferrer">MIT 许可</a>
        </figcaption>
      </figure>
      <div className="project-links">
        <a href="https://github.com/Doribelove/robot_arm-main" target="_blank" rel="noreferrer">实机控制源码 ↗</a>
        <a href="https://github.com/Doribelove/robot_arm-main/tree/main/piper_ros/src/piper_sim" target="_blank" rel="noreferrer">Gazebo 与 MuJoCo 仿真 ↗</a>
      </div>
    </section>
  );
}

export function WallSimulation() {
  return (
    <section id="wall-x" aria-labelledby="wall-x-title">
      <h3 className="demo-section-title" id="wall-x-title">Isaac Sim 仿真 · WALL-OSS-0.5 双臂桌面操作</h3>
      <p className="work-lead">
        我为 Isaac Sim 中的 EX001 双臂开发推理接口与任务控制器。WALL-OSS-0.5 读取机头和右腕图像、关节状态与任务指令，输出右手的位置修正量。控制器根据物体位姿协调双手抓取、对准和松开。仿真演示包括积木分装、定向擦板、旋盖、折巾和 USB 插接。
      </p>
      <figure className="work-video">
        <video width={1280} height={540} style={{ height: 'auto' }} controls playsInline preload="none"
          poster="/media/wall-x-usb-insertion.jpg" aria-labelledby="wall-x-usb-caption">
          <source src="/media/wall-x-usb-insertion.mp4" type="video/mp4" />
          <track kind="captions" src="/media/wall-x-usb-insertion-zh.vtt" srcLang="zh" label="中文画面说明" />
        </video>
        <figcaption id="wall-x-usb-caption">
          USB 插接仿真。双臂分别持住插头与插座，调整姿态并对准插入，依次松开后插头留在插座内。
        </figcaption>
      </figure>
      <div className="project-links">
        <a href={brightProject.simulation.href} target="_blank" rel="noreferrer">仿真控制源码与任务录像 ↗</a>
        <a href="https://github.com/Doribelove/wall-x/blob/main/examples/isaac_sim/evidence/results.json" target="_blank" rel="noreferrer">任务结果 ↗</a>
      </div>
    </section>
  );
}
