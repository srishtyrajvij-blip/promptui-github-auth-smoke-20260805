import Image from "next/image";
import Link from "next/link";
import { ArrowRight as _lr_ArrowRight, CalendarDays as _lr_CalendarDays, ChevronRight as _lr_ChevronRight, MapPin as _lr_MapPin, Play as _lr_Play, Radio as _lr_Radio, ShieldCheck as _lr_ShieldCheck, Trophy as _lr_Trophy, UsersRound as _lr_UsersRound } from 'lucide-react';
import { Countdown } from "../components/countdown";
import { FixtureCard } from "../components/fixture-card";
import { SiteFooter } from "../components/site-footer";
import { SiteHeader } from "../components/site-header";
import { TeamBadge } from "../components/team-badge";
import { SponsorLogo } from "../components/sponsor-logo";
import { fixtures, playCricketUrl, rules, sponsors, teams } from "../lib/tournament";
const ArrowRight = _lr_ArrowRight || (() => null);
const CalendarDays = _lr_CalendarDays || (() => null);
const ChevronRight = _lr_ChevronRight || (() => null);
const MapPin = _lr_MapPin || (() => null);
const Play = _lr_Play || (() => null);
const Radio = _lr_Radio || (() => null);
const ShieldCheck = _lr_ShieldCheck || (() => null);
const Trophy = _lr_Trophy || (() => null);
const UsersRound = _lr_UsersRound || (() => null);
export default function Home() {
    return (<>
      <SiteHeader />
      <main data-promptui-id="promptui-app-page-main-2" className="max-w-7xl mx-auto px-4">
        <section data-promptui-id="promptui-app-page-section-3" className="hero max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-4" className="hero-grain max-w-7xl mx-auto px-4"/>
          <div data-promptui-id="promptui-app-page-div-5" className="site-shell hero-grid max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-6" className="hero-copy max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-7" className="live-pill max-w-7xl mx-auto px-4"><span /> Milton Keynes · August 2026</div>
              <p data-promptui-id="promptui-app-page-p-9" className="eyebrow">MK AIR Cricket Club presents</p>
              <h1 data-promptui-id="promptui-app-page-h1-10" className="font-semibold tracking-tight">
                MK AIR<br />
                <em>ID Cup 2026</em>
              </h1>
              <p data-promptui-id="promptui-app-page-p-13" className="hero-campaign-line">100 balls <span /> One crown</p>
              <p data-promptui-id="promptui-app-page-p-15" className="hero-intro">
                Ten teams. Three grounds. A month of fearless community cricket—
                built around skill, spirit and one unforgettable Finals Day.
              </p>
              <div data-promptui-id="promptui-app-page-div-16" className="hero-actions max-w-7xl mx-auto px-4">
                <Link data-promptui-id="promptui-app-page-Link-17" className="button button-primary transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href="/fixtures">
                  Explore fixtures <ArrowRight size={18}/>
                </Link>
                <a data-promptui-id="promptui-app-page-a-19" className="button button-ghost transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href={playCricketUrl} target="_blank" rel="noreferrer">
                  <Radio size={18}/> Open Play-Cricket
                </a>
              </div>
              <div data-promptui-id="promptui-app-page-div-21" className="hero-count max-w-7xl mx-auto px-4">
                <span>Opening match in</span>
                <Countdown />
              </div>
            </div>
            <div data-promptui-id="promptui-app-page-div-24" className="hero-visual max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-25" className="hero-image-frame max-w-7xl mx-auto px-4">
                <Image src="/media/id-cup-hero.jpeg" alt="MK AIR ID Cup 2026 tournament poster" fill unoptimized priority sizes="(max-width: 900px) 100vw, 43vw"/>
                <div data-promptui-id="promptui-app-page-div-27" className="hero-image-fade max-w-7xl mx-auto px-4"/>
              </div>
              <div data-promptui-id="promptui-app-page-div-28" className="hero-score-tile max-w-7xl mx-auto px-4">
                <div data-promptui-id="promptui-app-page-div-29" className="max-w-7xl mx-auto px-4">
                  <span>NEXT MATCH</span>
                  <b>02 AUG · 16:00</b>
                </div>
                <div data-promptui-id="promptui-app-page-div-32" className="score-matchup max-w-7xl mx-auto px-4">
                  <TeamBadge name="White House CC"/>
                  <strong>WH</strong>
                  <small>VS</small>
                  <strong>FU</strong>
                  <TeamBadge name="Friends United – FX Masters"/>
                </div>
                <p><MapPin size={15}/> Emberton Cricket Ground</p>
              </div>
            </div>
          </div>
          <div data-promptui-id="promptui-app-page-div-40" className="hero-statbar max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-41" className="site-shell statbar-grid max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-42" className="max-w-7xl mx-auto px-4"><strong>10</strong><span>Teams</span></div>
              <div data-promptui-id="promptui-app-page-div-45" className="max-w-7xl mx-auto px-4"><strong>18</strong><span>Matches</span></div>
              <div data-promptui-id="promptui-app-page-div-48" className="max-w-7xl mx-auto px-4"><strong>3</strong><span>Venues</span></div>
              <div data-promptui-id="promptui-app-page-div-51" className="max-w-7xl mx-auto px-4"><strong>£750</strong><span>Winner prize</span></div>
              <div data-promptui-id="promptui-app-page-div-54" className="max-w-7xl mx-auto px-4"><strong>1</strong><span>Champion</span></div>
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-57" className="section next-section tournament-overview max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-58" className="site-shell max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-59" className="section-heading max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-60" className="max-w-7xl mx-auto px-4">
                <p data-promptui-id="promptui-app-page-p-61" className="eyebrow">Tournament control board</p>
                <h2 data-promptui-id="promptui-app-page-h2-62" className="font-semibold tracking-tight">Everything that matters.<br />One clear view.</h2>
              </div>
              <Link data-promptui-id="promptui-app-page-Link-64" href="/fixtures" className="text-link transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">All fixtures <ArrowRight size={17}/></Link>
            </div>
            <div data-promptui-id="promptui-app-page-div-66" className="tournament-bento max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-67" className="bento-match max-w-7xl mx-auto px-4">
                <div data-promptui-id="promptui-app-page-div-68" className="scoreboard-label max-w-7xl mx-auto px-4">
                  <span>Opening fixture</span>
                  <span data-promptui-id="promptui-app-page-span-70" className="scoreboard-lights" aria-hidden="true"><i /><i /><i /></span>
                </div>
                <FixtureCard fixture={fixtures[0]} featured/>
              </div>
              <aside data-promptui-id="promptui-app-page-aside-75" className="play-cricket-panel bento-official max-w-7xl mx-auto px-4">
                <div data-promptui-id="promptui-app-page-div-76" className="play-icon max-w-7xl mx-auto px-4"><Play fill="currentColor"/></div>
                <p data-promptui-id="promptui-app-page-p-78" className="eyebrow">Official scoring partner</p>
                <h3 data-promptui-id="promptui-app-page-h3-79" className="font-semibold tracking-tight">Verified on Play-Cricket.</h3>
                <p>
                  Fixtures, scorecards and verified results remain on Play-Cricket.
                  This site turns that official data into a faster, richer fan experience.
                </p>
                <a data-promptui-id="promptui-app-page-a-81" href={playCricketUrl} target="_blank" rel="noreferrer" className="button button-light transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                  Visit tournament hub <ArrowRight size={17}/>
                </a>
              </aside>
              <Link data-promptui-id="promptui-app-page-Link-83" href="/teams" className="bento-stat bento-teams transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                <span><UsersRound /> The field</span>
                <strong>10</strong>
                <b>teams ready</b>
                <small>Meet the contenders <ArrowRight /></small>
              </Link>
              <Link data-promptui-id="promptui-app-page-Link-90" href="/fixtures" className="bento-stat bento-finals transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                <span><Trophy /> Finals Day</span>
                <strong>30</strong>
                <b>August</b>
                <small>Westcroft · 09:00 <ArrowRight /></small>
              </Link>
              <Link data-promptui-id="promptui-app-page-Link-97" href="/venues" className="bento-venue transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                <Image src="/media/generated/cricket-ball-stumps.webp" alt="" fill unoptimized sizes="(max-width: 850px) 100vw, 70vw"/>
                <span data-promptui-id="promptui-app-page-span-99" className="bento-venue-shade"/>
                <span data-promptui-id="promptui-app-page-span-100" className="bento-venue-copy">
                  <small>Across Milton Keynes</small>
                  <strong>Three grounds.<br />One tournament.</strong>
                  <b><MapPin /> Westcroft · Wingrave · Emberton</b>
                </span>
                <span data-promptui-id="promptui-app-page-span-106" className="bento-venue-action">Explore venues <ArrowRight /></span>
              </Link>
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-108" className="section teams-section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-109" className="site-shell max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-110" className="section-heading max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-111" className="max-w-7xl mx-auto px-4">
                <p data-promptui-id="promptui-app-page-p-112" className="eyebrow">The contenders</p>
                <h2 data-promptui-id="promptui-app-page-h2-113" className="font-semibold tracking-tight">Ten teams. One mission.</h2>
              </div>
              <Link data-promptui-id="promptui-app-page-Link-114" href="/teams" className="text-link transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Meet every team <ArrowRight size={17}/></Link>
            </div>
            <div data-promptui-id="promptui-app-page-div-116" className="team-rail max-w-7xl mx-auto px-4">
              {teams.map((team, index) => (<article data-promptui-id="promptui-app-page-article-117" className="team-card max-w-7xl mx-auto px-4" key={team.name}>
                  <span data-promptui-id="promptui-app-page-span-118" className="team-number">{String(index + 1).padStart(2, "0")}</span>
                  <TeamBadge name={team.name} large/>
                  <div data-promptui-id="promptui-app-page-div-120" className="max-w-7xl mx-auto px-4">
                    <h3 data-promptui-id="promptui-app-page-h3-121" className="font-semibold tracking-tight">{team.shortName}</h3>
                    <p>{team.fixtures} league fixtures</p>
                  </div>
                  <ChevronRight data-promptui-id="promptui-app-page-ChevronRight-123" className="team-card-arrow" aria-hidden="true"/>
                </article>))}
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-124" className="cricket-story max-w-7xl mx-auto px-4" aria-label="The energy of community cricket">
          <div data-promptui-id="promptui-app-page-div-125" className="site-shell cricket-story-grid max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-126" className="cricket-story-lead max-w-7xl mx-auto px-4">
              <Image src="/media/generated/cricket-batting-wide.webp" alt="A cricket batter playing an attacking shot at a community ground" fill unoptimized sizes="(max-width: 850px) 100vw, 72vw"/>
              <div data-promptui-id="promptui-app-page-div-128" className="cricket-story-shade max-w-7xl mx-auto px-4"/>
              <span data-promptui-id="promptui-app-page-span-129" className="cricket-story-tag">01 · BAT</span>
              <div data-promptui-id="promptui-app-page-div-130" className="cricket-story-copy max-w-7xl mx-auto px-4">
                <p data-promptui-id="promptui-app-page-p-131" className="eyebrow">Milton Keynes takes the field</p>
                <h2 data-promptui-id="promptui-app-page-h2-132" className="font-semibold tracking-tight">Big-match energy.<br />Community at heart.</h2>
              </div>
            </div>
            <div data-promptui-id="promptui-app-page-div-134" className="cricket-story-stack max-w-7xl mx-auto px-4">
              <div data-promptui-id="promptui-app-page-div-135" className="cricket-story-image max-w-7xl mx-auto px-4">
                <Image src="/media/generated/cricket-bowling-wide.webp" alt="A community cricketer bowling at pace" fill unoptimized sizes="(max-width: 850px) 100vw, 28vw"/>
                <span data-promptui-id="promptui-app-page-span-137" className="cricket-story-tag">02 · BOWL</span>
              </div>
              <div data-promptui-id="promptui-app-page-div-138" className="cricket-story-image max-w-7xl mx-auto px-4">
                <Image src="/media/generated/cricket-ball-stumps.webp" alt="A red cricket ball beside wooden stumps at an English park ground" fill unoptimized sizes="(max-width: 850px) 100vw, 28vw"/>
                <span data-promptui-id="promptui-app-page-span-140" className="cricket-story-tag">03 · BELONG</span>
              </div>
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-141" className="section format-section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-142" className="site-shell format-grid max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-143" className="format-copy max-w-7xl mx-auto px-4">
              <p data-promptui-id="promptui-app-page-p-144" className="eyebrow">Fast. Fearless. 100-ball cricket.</p>
              <h2 data-promptui-id="promptui-app-page-h2-145" className="font-semibold tracking-tight">Every ball moves the story forward.</h2>
              <p>
                A compact format with bold decisions, rapid momentum and no room
                to drift. The top four teams advance to Finals Day.
              </p>
              <Link data-promptui-id="promptui-app-page-Link-147" href="/rules" className="button button-primary transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                Tournament essentials <ShieldCheck size={18}/>
              </Link>
            </div>
            <div data-promptui-id="promptui-app-page-div-149" className="rule-grid max-w-7xl mx-auto px-4">
              {rules.map(([value, label]) => (<div data-promptui-id="promptui-app-page-div-150" className="rule-card max-w-7xl mx-auto px-4" key={value}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>))}
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-153" className="section finals-section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-154" className="site-shell finals-card max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-155" className="max-w-7xl mx-auto px-4">
              <p data-promptui-id="promptui-app-page-p-156" className="eyebrow">Finals Day · 30 August</p>
              <h2 data-promptui-id="promptui-app-page-h2-157" className="font-semibold tracking-tight">Four qualify.<br />Only one lifts the cup.</h2>
              <div data-promptui-id="promptui-app-page-div-159" className="finals-meta max-w-7xl mx-auto px-4">
                <span><CalendarDays /> Sunday, 30 August</span>
                <span><MapPin /> Westcroft Cricket Ground</span>
              </div>
              <Link data-promptui-id="promptui-app-page-Link-164" href="/fixtures" className="button button-light transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">View the road to the final <ArrowRight size={18}/></Link>
            </div>
            <div data-promptui-id="promptui-app-page-div-166" className="trophy-orbit max-w-7xl mx-auto px-4">
              <span data-promptui-id="promptui-app-page-span-167" className="orbit orbit-one"/>
              <span data-promptui-id="promptui-app-page-span-168" className="orbit orbit-two"/>
              <Trophy aria-label="Championship trophy"/>
              <b>THE FINAL</b>
              <small>16:00</small>
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-172" className="section poster-section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-173" className="site-shell poster-grid max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-page-div-174" className="poster-frame poster-primary max-w-7xl mx-auto px-4">
              <Image src="/media/id-cup-teams.jpeg" alt="MK AIR ID Cup 2026 participating teams poster" fill unoptimized sizes="(max-width: 800px) 92vw, 39vw"/>
            </div>
            <div data-promptui-id="promptui-app-page-div-176" className="poster-copy max-w-7xl mx-auto px-4">
              <p data-promptui-id="promptui-app-page-p-177" className="eyebrow">Proudly community-powered</p>
              <h2 data-promptui-id="promptui-app-page-h2-178" className="font-semibold tracking-tight">Made in Milton Keynes.</h2>
              <p>
                Follow match-day stories, club announcements and tournament
                moments across MK AIR Cricket Club&apos;s official channels.
              </p>
              <div data-promptui-id="promptui-app-page-div-180" className="social-actions max-w-7xl mx-auto px-4">
                <a data-promptui-id="promptui-app-page-a-181" className="button button-primary transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href="https://www.instagram.com/mkaircricketclub/" target="_blank" rel="noreferrer">Instagram <ArrowRight size={17}/></a>
                <a data-promptui-id="promptui-app-page-a-183" className="button button-outline transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95" href="https://www.facebook.com/profile.php?id=61590467047263" target="_blank" rel="noreferrer">Facebook <ArrowRight size={17}/></a>
              </div>
              <div data-promptui-id="promptui-app-page-div-185" className="community-note max-w-7xl mx-auto px-4">
                <UsersRound />
                <div data-promptui-id="promptui-app-page-div-187" className="max-w-7xl mx-auto px-4"><b>Cricket with a bigger purpose</b><span>Community, connection and sporting excellence.</span></div>
              </div>
            </div>
          </div>
        </section>

        <section data-promptui-id="promptui-app-page-section-190" className="sponsor-section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-page-div-191" className="site-shell max-w-7xl mx-auto px-4">
            <p data-promptui-id="promptui-app-page-p-192" className="sponsor-title">Proudly supported by</p>
            <div data-promptui-id="promptui-app-page-div-193" className="sponsor-grid max-w-7xl mx-auto px-4">
              {sponsors.map((sponsor) => (<div data-promptui-id="promptui-app-page-div-194" className="sponsor max-w-7xl mx-auto px-4" key={sponsor.name}>
                  <SponsorLogo name={sponsor.name} crop={sponsor.logoCrop}/>
                  <span>{sponsor.line}</span>
                </div>))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>);
}
