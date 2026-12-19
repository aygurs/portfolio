import FadeIn from './animations/FadeIn';
import Stagger from './animations/Stagger';
import ProfileCard from './ProfileCard';
import ArrowUpRight from './ArrowUpRight';
import { skillGroups, jobs, projects } from '../data/portfolio';
import styles from './PortfolioContent.module.css';

export default function PortfolioContent() {
  return (
    <div className={styles.layout}>
      <ProfileCard />
      <div className={styles.content}>
        <section id="about" className={styles.section}>
          <FadeIn>
            <p className={styles.label}>A little about me</p>
          </FadeIn>
          <FadeIn>
            <h2>
              Curious by nature<span className="accent">.</span>
              <br />
              Engineer by choice<span className="accent">.</span>
            </h2>
          </FadeIn>
          <FadeIn>
            <p>
              I'm a software engineer and computer science student motivated by curiosity and a desire to keep improving. 
              I enjoy getting to the fundamentals of a problem, pushing myself beyond what I already know and taking on 
              challenges that help me grow as an engineer. If I don't understand something, I'm determined to figure it out.
            </p>
          </FadeIn>
          <FadeIn>
            <p>
              My background in veterinary medicine has shaped the way I think about the impact of technology. 
              I care about building useful, accessible software that makes a positive difference, no matter how small.
            </p>
          </FadeIn>
          <FadeIn>
            <p>
              Technology doesn't have to change the world to make someone's world a little better.
            </p>
          </FadeIn>
          <h3>My toolkit</h3>
          <div className={styles.skillGroups}>
            {skillGroups.map((group) => (
              <div className={styles.skillGroup} key={group.name}>
                <h4 className={styles.skillGroupTitle}>{group.name}</h4>
                <Stagger className={styles.skills}>
                  {group.skills.map((skill) => (
                    <span className={styles.skill} key={skill.name}>
                      <img src={skill.icon} alt="" width="20" height="20" />
                      {skill.name}
                    </span>
                  ))}
                </Stagger>
              </div>
            ))}
          </div>
        </section>
        <section id="experience" className={styles.section}>
          <FadeIn>
            <h2>
              Experience<span className="accent">.</span>
            </h2>
          </FadeIn>
          <Stagger className={styles.entries}>
            {jobs.map((job) => (
              <article className={styles.job} key={job.name}>
                <p className={styles.label}>{job.period}</p>
                <h3>{job.name}</h3>
                <p>{job.role}</p>
                <p>{job.description}</p>
              </article>
            ))}
          </Stagger>
        </section>
        <section id="projects" className={styles.section}>
          <FadeIn>
            <h2>
              Projects<span className="accent">.</span>
            </h2>
          </FadeIn>
          <Stagger className={styles.projects}>
            {projects.map((project) => (
              <article key={project.id} className={styles.project}>
                <img
                  className={styles.projectImage}
                  src={project.image}
                  alt=""
                  width={project.width}
                  height={project.height}
                  loading="lazy"
                  decoding="async"
                />
                <div className={styles.projectInfo}>
                  <p className={styles.label}>{project.category}</p>
                  <h3>
                    <a
                      className={styles.projectLink}
                      href={project.repository}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`View ${project.name} on GitHub (opens in a new tab)`}
                    >
                      <span>
                        {project.name}
                        <span className="accent">.</span>
                      </span>
                      <ArrowUpRight className={styles.projectArrow} />
                    </a>
                  </h3>
                  <p>{project.description}</p>
                </div>
              </article>
            ))}
          </Stagger>
        </section>
      </div>
    </div>
  );
}
