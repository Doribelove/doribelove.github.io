import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, ArrowUpRight, Download, FileText, GitBranch, Mail } from 'lucide-react';
import { brightProject, featuredProjects, igoProject } from './featured';
import BrightDemos from './bright-demos';
import { publications } from './publications';
import {
  contributions,
  contributionsAsOf,
  contributionArchive,
  contributionProjectCount,
  email,
  github,
  representativeContributions,
  resumePdf,
  skills,
  updatedOn,
} from './content';
import styles from './profile.module.css';

const highlights = ['autolabor', 'cube'];
const projectOrder = ['piper', 'layered-planner', igoProject.id, 'drone', 'huawei'];
const sectionTitle = (title: string, english: string) => (
  <h2 className={styles.heading}>
    {title}
    <span lang="en">{english}</span>
  </h2>
);

export default function Home() {
  return (
    <div className={styles.page} id="top">
      <a className="skip-link" href="#main">
        跳到主要内容
      </a>
      <div className={styles.shell}>
        <header className={styles.header}>
          <a
            className={styles.signature}
            href="#top"
            aria-label="Dori，返回页首"
          >
            Dori<span>.</span>
          </a>
          <nav aria-label="页面导航">
            <a href="#projects">项目</a>
            <a href="#publications">论文</a>
            <a href="#opensource">开源</a>
            <Link href="/resume/">
              简历 <ArrowUpRight size={14} aria-hidden="true" />
            </Link>
          </nav>
        </header>
        <main id="main">
          <section className={styles.intro} aria-label="个人介绍">
            <h1 lang="en">YongQi Li</h1>
            <p className={styles.role}>机器人导航与具身智能</p>
            <p className={styles.bio}>
              我在电子科技大学研究机器人如何找到路、避开障碍、完成操作。
              <br className={styles.desktopBreak} />
              我把规划和控制算法部署到机场清扫车、双臂机器人和无人机上。
            </p>
            <div className={styles.contacts} id="contact">
              <a href={github}>
                <GitBranch size={16} aria-hidden="true" />
                GitHub
              </a>
              <a href={'mailto:' + email}>
                <Mail size={16} aria-hidden="true" />
                {email}
              </a>
              <a href={resumePdf} download>
                <Download size={16} aria-hidden="true" />
                下载简历 PDF
              </a>
              <Link href="/resume/">
                <FileText size={16} aria-hidden="true" />
                打印简历
              </Link>
            </div>
          </section>

          <section id="projects" className={styles.section}>
            <div className={styles.sectionTop}>
              {sectionTitle('核心完整项目', 'Selected work')}
              <Link className={styles.more} href="/projects/">
                全部 {featuredProjects.length} 个项目{' '}
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
            <article id={brightProject.id} className={styles.bright}>
              <div className={styles.caption}>{brightProject.category}</div>
              <div className={styles.brightHeading}>
                <h3 className={styles.projectTitle}>
                  <Link href="/projects/#bright">{brightProject.name}</Link>
                </h3>
                <a href={brightProject.href} className={styles.more}>
                  实机源码 <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
              <p className={styles.summary}>{brightProject.summary}</p>
              <BrightDemos />
              <div className={styles.simulation}>
                <p className={styles.summary}>{brightProject.simulation.summary}</p>
                <div className={styles.links}>
                  <Link href="/projects/#wall-x">
                    USB 插接仿真 <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <a href={brightProject.simulation.href}>
                    仿真源码 <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
            <div className={styles.covers}>
              {featuredProjects
                .filter((p) => 'image' in p)
                .filter((p) => highlights.includes(p.id))
                .map((p) => (
                  <article key={p.id}>
                    <Link href={'/projects/#' + p.id} className={styles.cover}>
                      <Image
                        unoptimized
                        src={p.image}
                        alt={p.alt}
                        width={960}
                        height={540}
                        sizes="(max-width: 700px) 100vw, 50vw"
                      />
                    </Link>
                    <div className={styles.caption}>{p.category}</div>
                    <h3 className={styles.projectTitle}>
                      <Link href={'/projects/#' + p.id}>{p.name}</Link>
                    </h3>
                    <p className={styles.summary}>{p.summary}</p>
                    <div className={styles.links}>
                      <Link href={'/projects/#' + p.id}>
                        实机演示 <ArrowRight size={14} aria-hidden="true" />
                      </Link>
                      {p.href && (
                        <a href={p.href}>
                          源代码 <ArrowUpRight size={14} aria-hidden="true" />
                        </a>
                      )}
                    </div>
                  </article>
                ))}
            </div>
            <div className={styles.catalog}>
              {projectOrder.map((id) => {
                const p = featuredProjects.find((project) => project.id === id);
                if (!p) return null;
                return (
                  <Link
                    key={id}
                    id={id === 'layered-planner' ? 'experiments' : undefined}
                    href={'/projects/#' + id}
                    className={styles.projectRow}
                  >
                    <span>
                      {p.name}
                      {id === igoProject.id && <span className={styles.indexNote}>{p.category}</span>}
                    </span>
                    <small>{p.summary}</small>
                    <ArrowRight size={16} aria-hidden="true" />
                  </Link>
                );
              })}
            </div>
          </section>

          <section id="publications" className={styles.section}>
            <div className={styles.sectionTop}>
              {sectionTitle('论文', 'Publications')}
            </div>
            {publications.map((paper) => (
              <article key={paper.id} className={styles.paper}>
                <div className={styles.paperMeta}>
                  <strong>{paper.status}</strong>
                  <span>{paper.role}</span>
                </div>
                <div>
                  <h3>{paper.title}</h3>
                  {paper.authors && <p className={styles.authors}>{paper.authors}</p>}
                  <div className={styles.links}>
                    {paper.links.map((l) => (
                      <a href={l.href} key={l.href}>
                        {l.name}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </section>

          <section id="opensource" className={styles.section}>
            <div className={styles.sectionTop}>
              {sectionTitle('开源贡献', 'Open source')}
            </div>
            <p className={styles.lede}>
              截至 {contributionsAsOf}，我提交的{' '}
              <strong>{contributions.length} 个 PR</strong> 已合并到{' '}
              {contributionProjectCount} 个上游仓库。
            </p>
            <div className={styles.contributions}>
              {representativeContributions.map((p) => (
                <a key={p.href} href={p.href} className={styles.contribution}>
                  <small>{p.project}</small>
                  <span>{p.title}</span>
                  <em>
                    #{p.number}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </em>
                </a>
              ))}
            </div>
            <div className={styles.links}>
              <a href="https://github.com/search?q=is%3Apr+is%3Amerged+author%3ADoribelove+-user%3ADoribelove&type=pullrequests">
                全部已合并 PR <ArrowUpRight size={14} aria-hidden="true" />
              </a>
              <a href={contributionArchive} download>
                下载贡献明细
              </a>
            </div>
          </section>

          <section id="skills" className={styles.section}>
            <div className={styles.sectionTop}>
              {sectionTitle('技术与经历', 'Background')}
            </div>
            <dl className={styles.skills}>
              {skills.map((skill) => (
                <div key={skill.title}>
                  <dt>{skill.title}</dt>
                  <dd>{skill.text}</dd>
                </div>
              ))}
              <div>
                <dt>教育</dt>
                <dd>电子科技大学 · 机器人导航与运动规划</dd>
              </div>
              <div>
                <dt>开源社区</dt>
                <dd className={styles.inlineLinks}>
                  <a href="https://github.com/orgs/fossasia/people?query=Doribelove">
                    FOSSASIA ↗
                  </a>
                  <a href="https://github.com/orgs/yfosp/people?query=Doribelove">
                    YFOSP ↗
                  </a>
                </dd>
              </div>
            </dl>
          </section>
        </main>
        <footer className={styles.footer}>
          <span>YongQi Li · 更新于 {updatedOn}</span>
          <a href="#top">返回顶部 ↑</a>
        </footer>
      </div>
    </div>
  );
}
