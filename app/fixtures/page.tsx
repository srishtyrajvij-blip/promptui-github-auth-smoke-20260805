import { FixtureCard } from "../../components/fixture-card";
import { MatchDayWeather } from "../../components/match-day-weather";
import { PageHero } from "../../components/page-hero";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { fixtures, matchDayAnchor, playCricketLinks } from "../../lib/tournament";
import { BarChart3 as _lr_BarChart3, CalendarDays as _lr_CalendarDays, ExternalLink as _lr_ExternalLink, ListChecks as _lr_ListChecks, MapPin as _lr_MapPin } from 'lucide-react';
import styles from "./fixtures-refinement.module.css";
const BarChart3 = _lr_BarChart3 || (() => null);
const CalendarDays = _lr_CalendarDays || (() => null);
const ExternalLink = _lr_ExternalLink || (() => null);
const ListChecks = _lr_ListChecks || (() => null);
const MapPin = _lr_MapPin || (() => null);
export const metadata = { title: "Match Day" };
export default function FixturesPage() {
    const dates = [...new Set(fixtures.map((fixture) => fixture.displayDate))];
    const venueNames = [...new Set(fixtures.map((fixture) => fixture.venue))];
    const weatherDays = dates.map((label) => {
        const fixture = fixtures.find((item) => item.displayDate === label)!;
        return { label, date: fixture.date };
    });
    return (<>
      <SiteHeader />
      <main data-promptui-id="promptui-app-fixtures-page-main-2" className={`max-w-7xl mx-auto px-4 ${styles.fixturePage}`}>
        <PageHero eyebrow="Mobile match-day guide" title="Every ID Cup match. One clear view." copy="Choose a tournament day, find the ground and open the official Play-Cricket hub for verified fixtures, results and scorecards."/>
        <section data-promptui-id="promptui-app-fixtures-page-section-4" className="section fixture-page-section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-fixtures-page-div-5" className="site-shell max-w-7xl mx-auto px-4">
            <div data-promptui-id="promptui-app-fixtures-page-div-6" className={styles.fixtureOverview} aria-label="Fixture overview">
              <div data-promptui-id="promptui-app-fixtures-page-div-7">
                <span><CalendarDays size={15}/> Tournament days</span>
                <strong>{dates.length}</strong>
              </div>
              <div data-promptui-id="promptui-app-fixtures-page-div-11">
                <span><ListChecks size={15}/> Listed matches</span>
                <strong>{fixtures.length}</strong>
              </div>
              <div data-promptui-id="promptui-app-fixtures-page-div-15">
                <span><MapPin size={15}/> Venues in use</span>
                <strong>{venueNames.length}</strong>
              </div>
            </div>

            <div data-promptui-id="promptui-app-fixtures-page-div-6" className={`play-cricket-hub max-w-7xl mx-auto px-4 ${styles.officialHub}`} aria-label="Official Play-Cricket links">
              <div data-promptui-id="promptui-app-fixtures-page-div-7" className="max-w-7xl mx-auto px-4">
                <span data-promptui-id="promptui-app-fixtures-page-span-8" className="pulse-dot"/>
                <div data-promptui-id="promptui-app-fixtures-page-div-9" className="max-w-7xl mx-auto px-4">
                  <b>Public ID Cup hub on Play-Cricket</b>
                  <p>Play-Cricket remains the official source for results, scorecards, teams and statistics.</p>
                </div>
              </div>
              <nav data-promptui-id="promptui-app-fixtures-page-nav-12" className="max-w-7xl mx-auto px-4">
                <a data-promptui-id="promptui-app-fixtures-page-a-13" href={playCricketLinks.matches} target="_blank" rel="noreferrer" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><ListChecks /> Fixtures & results <ExternalLink /></a>
                <a data-promptui-id="promptui-app-fixtures-page-a-16" href={playCricketLinks.teams} target="_blank" rel="noreferrer" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Teams <ExternalLink /></a>
                <a data-promptui-id="promptui-app-fixtures-page-a-18" href={playCricketLinks.statistics} target="_blank" rel="noreferrer" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><BarChart3 /> Statistics <ExternalLink /></a>
              </nav>
            </div>

            <MatchDayWeather days={weatherDays}/>

            <div data-promptui-id="promptui-app-fixtures-page-div-35" className={styles.dayNavigationShell}>
              <div data-promptui-id="promptui-app-fixtures-page-div-36" className={styles.dayNavigationLabel}>
                <span>Jump to match day</span>
                <small>{fixtures.length} matches grouped by date</small>
              </div>
              <nav data-promptui-id="promptui-app-fixtures-page-nav-22" className="match-day-jump max-w-7xl mx-auto px-4" aria-label="Jump to match day">
                {dates.map((date) => {
            const count = fixtures.filter((fixture) => fixture.displayDate === date).length;
            return <a data-promptui-id="promptui-app-fixtures-page-a-23" key={date} href={`#${matchDayAnchor(date)}`} className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95"><b>{date}</b><span>{count} {count === 1 ? "match" : "matches"}</span></a>;
        })}
              </nav>
            </div>

            {dates.map((date) => {
            const dayFixtures = fixtures.filter((fixture) => fixture.displayDate === date);
            const venues = [...new Set(dayFixtures.map((fixture) => fixture.venue))];
            return (<section data-promptui-id="promptui-app-fixtures-page-section-26" className="fixture-day max-w-7xl mx-auto px-4" id={matchDayAnchor(date)} key={date}>
                  <header data-promptui-id="promptui-app-fixtures-page-header-27" className="date-flag max-w-7xl mx-auto px-4">
                    <b>{date.split(" ")[0]}</b>
                    <span>{date.split(" ")[1]}</span>
                    <small>{dayFixtures.length} matches · {venues.join(" + ")}</small>
                  </header>
                  <div data-promptui-id="promptui-app-fixtures-page-div-31" className="fixture-list max-w-7xl mx-auto px-4">
                    <div data-promptui-id="promptui-app-fixtures-page-div-49" className={styles.daySummary}>
                      <div data-promptui-id="promptui-app-fixtures-page-div-50">
                        <strong>{date}</strong>
                        <span>{dayFixtures.length} {dayFixtures.length === 1 ? "match" : "matches"}</span>
                      </div>
                      <p>{venues.join(" · ")}</p>
                    </div>
                    {dayFixtures.map((fixture) => <FixtureCard key={fixture.id} fixture={fixture}/>)}
                  </div>
                </section>);
        })}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>);
}
