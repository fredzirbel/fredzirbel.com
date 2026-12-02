import BrandIcon from '@/components/sections/BrandIcon';
import { trackClick } from '@/lib/analytics';
import { capabilityGroups, earnedCertifications } from '@/lib/portfolio';

const education = [
  {
    degree: 'M.S. Cybersecurity & Information Assurance',
    school: 'Western Governors University',
    href: 'https://www.wgu.edu/online-it-degrees/cybersecurity-information-assurance-masters-program.html#courses',
  },
  {
    degree: 'B.S. Information Systems',
    school: 'The University of Texas at Arlington',
    href: 'https://www.uta.edu/academics/programs/information-systems-bba-bs',
  },
] as const;

export default function Bento({ sectionNumber }: { sectionNumber: '03' | '04' }) {
  return (
    <section id="credentials" className="mx-auto max-w-[1440px] scroll-mt-10 px-6 py-16 md:px-12">
      <p className="mb-8 font-mono text-xl uppercase tracking-[0.2em] text-muted"><span className="mr-4 text-ink">{sectionNumber}</span>Credentials</p>
      <div className="grid gap-4 lg:grid-cols-[1.25fr_0.75fr]">
        <div data-reveal className="overflow-hidden rounded-xl border border-line bg-panel/70">
          <div className="border-b border-line px-7 py-5">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-ink">Certifications</h2>
          </div>
          <div className="p-7">
            <div className="rounded-lg border border-signal/30 bg-signal/5 px-4 py-3">
              <p className="font-mono text-xs uppercase tracking-wider text-trace">In progress</p>
              <p className="mt-1 text-sm">ISACA CISM · Target Q1 2027</p>
            </div>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {earnedCertifications.map((cert) => {
                const content = <><BrandIcon name={cert.org} className={`${cert.org === 'comptia' ? '-my-2.5 size-10' : 'size-5'} shrink-0 opacity-70`} /><span>{cert.name}</span></>;
                const cls = 'flex items-center gap-3 rounded-lg border border-line px-4 py-3 font-mono text-xs';
                return <li key={cert.name}>{cert.href ? <a href={cert.href} target="_blank" rel="noopener noreferrer" {...trackClick(`cert-${cert.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`, `Credly: ${cert.name}`)} className={`${cls} hover:border-trace/50 hover:text-trace`}>{content}</a> : <div className={cls}>{content}</div>}</li>;
              })}
            </ul>
          </div>
        </div>
        <div data-reveal data-reveal-delay={0.06} className="flex flex-col overflow-hidden rounded-xl border border-line bg-panel/70">
          <div className="border-b border-line px-7 py-5">
            <h2 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-ink">Education</h2>
          </div>
          <ul className="grid flex-1 gap-3 p-7">
            {education.map((degree) => (
              <li key={degree.degree} className="flex">
                <a
                  href={degree.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...trackClick(`edu-${degree.degree.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}`, `Program: ${degree.school}`)}
                  className="group flex flex-1 flex-col justify-center rounded-lg border border-line px-5 py-4 text-sm hover:border-trace/50"
                >
                  <span className="text-ink group-hover:text-trace">{degree.degree}</span>
                  <span className="mt-1 text-muted">{degree.school}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <div data-reveal className="mt-4 overflow-hidden rounded-xl border border-line bg-panel/70">
        <div className="border-b border-line px-7 py-5">
          <h2 className="font-display text-2xl font-bold uppercase tracking-[0.08em] text-ink">Toolkit</h2>
          <p className="mt-2 text-sm text-muted lg:whitespace-nowrap">Engineering capabilities developed through active hands-on projects and continued technical development.</p>
        </div>
        <div className="grid md:grid-cols-3">
          {capabilityGroups.map((group) => (
            <div key={group.heading} className="border-b border-line p-7 last:border-b-0 md:border-b-0 md:border-r md:last:border-r-0">
              <h3 className="font-mono text-xs uppercase tracking-[0.18em] text-ink">{group.heading}</h3>
              <ul className="mt-5 list-disc space-y-2 pl-5 text-sm text-muted marker:text-trace">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
