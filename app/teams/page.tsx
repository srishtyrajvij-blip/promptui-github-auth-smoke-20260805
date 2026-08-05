import { PageHero } from "../../components/page-hero";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { TeamBadge } from "../../components/team-badge";
import { fixtures, teams } from "../../lib/tournament";
import { ArrowUpRight as _lr_ArrowUpRight } from 'lucide-react';
const ArrowUpRight = _lr_ArrowUpRight || (() => null);
export const metadata = { title: "Teams" };
export default function TeamsPage() {
    return (<>
      <SiteHeader />
      <main data-promptui-id="promptui-app-teams-page-main-2" className="max-w-7xl mx-auto px-4">
        <PageHero eyebrow="The 2026 field" title="Ten teams enter." copy="A single league table. Three matches each. Four places on Finals Day."/>
        <section data-promptui-id="promptui-app-teams-page-section-4" className="section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-teams-page-div-5" className="site-shell team-directory max-w-7xl mx-auto px-4">
            {teams.map((team, index) => {
            const next = fixtures.find((fixture) => fixture.teamA === team.name || fixture.teamB === team.name);
            return (<article data-promptui-id="promptui-app-teams-page-article-6" className="directory-card max-w-7xl mx-auto px-4" key={team.name}>
                  <span data-promptui-id="promptui-app-teams-page-span-7" className="team-number">{String(index + 1).padStart(2, "0")}</span>
                  <TeamBadge name={team.name} large/>
                  <h2 data-promptui-id="promptui-app-teams-page-h2-9" className="font-semibold tracking-tight">{team.name}</h2>
                  <p>{team.fixtures} league fixtures</p>
                  <div data-promptui-id="promptui-app-teams-page-div-11" className="directory-next max-w-7xl mx-auto px-4">
                    <span>First fixture</span>
                    <b>{next ? `${next.displayDate} · ${next.time}` : "TBC"}</b>
                  </div>
                  <a data-promptui-id="promptui-app-teams-page-a-14" href="/fixtures" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">View schedule <ArrowUpRight size={17}/></a>
                </article>);
        })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>);
}
