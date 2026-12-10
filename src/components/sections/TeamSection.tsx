import { siteConfig } from "@/lib/siteConfig";

interface TeamMember {
  name: string;
  role: string;
  bio: string;
}

const TEAM_MEMBERS: TeamMember[] = [];

export function TeamSection() {
  if (!siteConfig.SHOW_TEAM || TEAM_MEMBERS.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="about-team-heading"
      className="border-t border-line bg-paper py-section-sm lg:py-section-lg"
    >
      <div className="mx-auto max-w-content px-5 md:px-8 lg:px-16">
        <h2 id="about-team-heading" className="text-h2 font-medium text-ink">
          Studio team
        </h2>
        <div className="mt-10 grid grid-cols-1 gap-8 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div key={member.name} className="border-t border-line pt-4">
              <h3 className="text-h3 font-medium text-ink">{member.name}</h3>
              <p className="mt-1 text-caption text-ink-2">{member.role}</p>
              <p className="mt-3 text-body text-ink-2">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
