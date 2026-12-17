'use client';

import Image from 'next/image';
import { useState } from 'react';
import styles from './drone-project.module.css';

const views = [
  { file: 'open', label: '张开', alt: '四旋翼装配模型，机腹下方的两根夹指向外张开' },
  { file: 'closed', label: '合拢', alt: '四旋翼装配模型，两根夹指向内合拢' },
  { file: 'detail', label: '夹爪细节', alt: '机腹双舵机与夹指连接处的局部模型' },
];

export default function GripperViews() {
  const [view, setView] = useState(views[0]);
  const src = `/drone-grip/${view.file}.webp`;

  return (
    <figure className={styles.viewer}>
      <figcaption>
        <fieldset className={styles.switcher}>
          <legend className="sr-only">选择夹爪视图</legend>
          {views.map((option) => (
            <button
              type="button"
              key={option.file}
              aria-pressed={view.file === option.file}
              onClick={() => setView(option)}
            >
              {option.label}
            </button>
          ))}
        </fieldset>
        <a href={src} target="_blank" rel="noreferrer" aria-label={`查看原图 · ${view.label}`}>原图 ↗</a>
      </figcaption>
      <Image unoptimized src={src} alt={view.alt} width={1600} height={1000} loading="lazy" />
    </figure>
  );
}
