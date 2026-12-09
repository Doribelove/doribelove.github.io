import styles from './bright-demos.module.css';

const demos = [
  {
    file: 'bright-towel-fold',
    title: '方巾折叠入框',
    result: '双臂连续对折两次，右爪将方巾放入黑色收纳框。',
  },
  {
    file: 'bright-block-sorting',
    title: '红蓝积木分碗',
    result: '依次将两块红色积木放进黄碗，再把一块蓝色积木放进绿碗。',
  },
];

export default function BrightDemos() {
  return (
    <div className={styles.gallery}>
      {demos.map(({ file, title, result }) => (
        <figure key={file} className={styles.demo}>
          <video
            width={512}
            height={288}
            controls
            playsInline
            preload="none"
            poster={'/media/' + file + '-poster.jpg'}
            aria-label={'BRIGHT 实机演示 · ' + title}
          >
            <source src={'/media/' + file + '.mp4'} type="video/mp4" />
            <track
              kind="captions"
              src={'/media/' + file + '-zh.vtt'}
              srcLang="zh"
              label="中文画面说明"
            />
            <a href={'/media/' + file + '.mp4'}>打开{title}视频</a>
          </video>
          <figcaption>
            <strong>{title}</strong>
            <small>实机 · 2 倍速</small>
            <p>{result}</p>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}
