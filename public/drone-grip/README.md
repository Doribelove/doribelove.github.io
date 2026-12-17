# 四旋翼无人机与双舵机夹爪

[查看项目与视频](https://doribelove.github.io/projects/#drone-gripper)　·　[旋转查看整机](gripper.stl)　·　[下载 SolidWorks 装配包](https://doribelove.github.io/drone-grip/gripper-solidworks.zip)

![四旋翼、机腹相机与处于张开姿态的双舵机夹爪](open.webp)

机腹下方的两台舵机各驱动一片宽夹指。红色叉架连接舵机输出轴和夹指，夹指外侧开槽，内侧装有带横纹的接触垫。两幅图分别展示夹指合拢后的相对位置和舵机连接处。

| 合拢姿态 | 机腹与夹指 |
| :---: | :---: |
| [![夹爪合拢](closed.webp)](closed.webp) | [![双舵机和夹指细节](detail.webp)](detail.webp) |

## 打开模型

将 [ZIP](https://doribelove.github.io/drone-grip/gripper-solidworks.zip) 整体解压，保持文件在同一目录下。用 SOLIDWORKS 2026 打开下列任一装配体。两套装配共用 30 个 `.SLDPRT` 零件文件，每套含 74 个固定组件实例，零件以导入实体保存。

| 文件 | 夹指相对竖直方向 | 模型指尖内侧间距 |
| --- | --- | ---: |
| `Quad-Open.SLDASM` | 向外 18° | 105.7 mm |
| `Quad-Closed.SLDASM` | 向内 7° | 3.7 mm |

[STEP 装配](https://doribelove.github.io/drone-grip/gripper.step) 和 [GLB 彩色模型](https://doribelove.github.io/drone-grip/gripper.glb) 均为张开姿态。STEP 使用毫米，GLB 使用米、Y 轴向上。STL 用于 GitHub 三维预览。

## 参考实拍

| [![夹空与重新对准](attempts.jpg)](https://doribelove.github.io/drone-grip/attempts.mp4) | [![抓起玩偶并投放](transfer.jpg)](https://doribelove.github.io/drone-grip/transfer.mp4) |
| :--- | :--- |
| [多次对准与夹空 · 24 秒](https://doribelove.github.io/drone-grip/attempts.mp4) | [抓取与投放 · 32 秒](https://doribelove.github.io/drone-grip/transfer.mp4) |
| 观察夹爪合拢和升起时玩偶的位置。 | 约第 25 秒玩偶离开桌面，随后被移至蓝色收纳篮上方释放。 |

视频和封面节选、裁剪自 Johnathan Tucker 等人（Stanford University、Physical Intelligence）的 [AirVLA](https://airvla.github.io/) [原始演示](https://airvla.github.io/video/tasks/comp_success.mp4)，起点分别约为 02:11 和 02:43.5。片段附中文画面说明，按 [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) 分享。

## 尺寸与建模

电机中心距 260 × 190 mm、三叶桨直径 180 mm、机架板厚 3 mm 取自 [ModalAI Starling 2 Max 规格表](https://docs.modalai.com/starling-2-max-datasheet/)。按实拍与 [AirVLA 论文图 2](https://arxiv.org/abs/2603.25038) 的比例估算夹爪和安装件尺寸。模型中两舵机转轴相距 60 mm，转轴至指尖长 117 mm，接触垫厚 4 mm。

[建模脚本](build.py) 可调整轴距、夹指长度、垫厚和开合角度。在空目录放入脚本，用 Python 3.12 运行下列命令。

```sh
python -m pip install cadquery==2.6.1 trimesh==4.9.0 pillow
python build.py --check
```

脚本生成两种姿态的 STEP、单件 STEP、装配变换和预览网格，并逐对检查组件间的实体交叠。SOLIDWORKS 装配包由单件 STEP 和对应姿态的装配变换生成。
