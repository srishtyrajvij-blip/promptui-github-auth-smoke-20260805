import { PageHero } from "../../components/page-hero";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { playCricketUrl } from "../../lib/tournament";
import { Check as _lr_Check, ExternalLink as _lr_ExternalLink, ShieldCheck as _lr_ShieldCheck } from 'lucide-react';
const Check = _lr_Check || (() => null);
const ExternalLink = _lr_ExternalLink || (() => null);
const ShieldCheck = _lr_ShieldCheck || (() => null);
export const metadata = { title: "Rules" };
const sections = [
    { title: "The format", points: ["100 balls per innings", "Ends change after every 10 balls", "A bowler may deliver five or ten consecutive balls", "Maximum 20 balls per bowler in a full match"] },
    { title: "Powerplay", points: ["First 25 balls of each innings", "Two fielders allowed outside the circle during the powerplay", "Maximum five outside after the powerplay", "Reduced-match powerplay is 25%, rounded up"] },
    { title: "Match result", points: ["Most runs wins", "A tied match proceeds to a five-ball Super Over", "If still tied: wickets, then boundaries, then toss", "Duckworth/Lewis method may apply to eligible reduced matches"] },
    { title: "Spirit & safety", points: ["Umpire decisions are final", "Abuse of officials, volunteers or teams is not tolerated", "Under-18 batters must wear a helmet with face guard", "Each team is responsible for its own insurance and equipment"] },
];
export default function RulesPage() {
    return (<>
      <SiteHeader />
      <main data-promptui-id="promptui-app-rules-page-main-2" className="max-w-7xl mx-auto px-4">
        <PageHero eyebrow="Tournament essentials" title="Know the game." copy="A quick public guide to the ECB 100-ball format and the MK AIR Independence Cup. The official committee document always takes precedence."/>
        <section data-promptui-id="promptui-app-rules-page-section-4" className="section rules-page max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-rules-page-div-5" className="site-shell max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-rules-page-div-6" className="official-note max-w-7xl mx-auto px-4">
              <ShieldCheck />
              <div data-promptui-id="promptui-app-rules-page-div-8" className="max-w-7xl mx-auto px-4"><b>Official-rule precedence</b><p>This digital summary is for convenience. Committee-issued tournament rules remain authoritative.</p></div>
            </div>
            <div data-promptui-id="promptui-app-rules-page-div-11" className="rules-directory max-w-7xl mx-auto px-4">
              {sections.map((section, index) => (<article data-promptui-id="promptui-app-rules-page-article-12" className="rules-block max-w-7xl mx-auto px-4" key={section.title}>
                  <span>0{index + 1}</span>
                  <h2 data-promptui-id="promptui-app-rules-page-h2-14" className="font-semibold tracking-tight">{section.title}</h2>
                  <ul>
                    {section.points.map((point) => <li key={point}><Check size={18}/> {point}</li>)}
                  </ul>
                </article>))}
            </div>
            <div data-promptui-id="promptui-app-rules-page-div-18" className="points-card max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-rules-page-div-19" className="max-w-7xl mx-auto px-4">
                <p data-promptui-id="promptui-app-rules-page-p-20" className="eyebrow">League points</p>
                <h2 data-promptui-id="promptui-app-rules-page-h2-21" className="font-semibold tracking-tight">Every performance counts.</h2>
              </div>
              <div data-promptui-id="promptui-app-rules-page-div-22" className="points-grid max-w-7xl mx-auto px-4">
                <div data-promptui-id="promptui-app-rules-page-div-23" className="max-w-7xl mx-auto px-4"><strong>20</strong><span>Win</span></div>
                <div data-promptui-id="promptui-app-rules-page-div-26" className="max-w-7xl mx-auto px-4"><strong>6+</strong><span>Tie / abandoned</span></div>
                <div data-promptui-id="promptui-app-rules-page-div-29" className="max-w-7xl mx-auto px-4"><strong>+5</strong><span>Max batting bonus</span></div>
                <div data-promptui-id="promptui-app-rules-page-div-32" className="max-w-7xl mx-auto px-4"><strong>−10</strong><span>Conceded match</span></div>
              </div>
              <a data-promptui-id="promptui-app-rules-page-a-35" href={playCricketUrl} target="_blank" rel="noreferrer" className="button button-light transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Official Play-Cricket site <ExternalLink size={17}/></a>
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>);
}
