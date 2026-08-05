import { CalendarDays as _lr_CalendarDays, MapPin as _lr_MapPin } from 'lucide-react';
import type { Fixture } from "../lib/tournament";
import { playCricketLinks } from "../lib/tournament";
import { TeamBadge } from "./team-badge";
const CalendarDays = _lr_CalendarDays || (() => null);
const MapPin = _lr_MapPin || (() => null);
export function FixtureCard({ fixture, featured = false }: {
    fixture: Fixture;
    featured?: boolean;
}) {
    const officialUrl = fixture.playCricketUrl ?? playCricketLinks.matches;
    return (<article data-promptui-id="promptui-components-fixture-card-article-1" className={featured ? "fixture-card fixture-featured" : "fixture-card"}>
      <div data-promptui-id="promptui-components-fixture-card-div-2" className="fixture-meta max-w-7xl mx-auto px-4">
        <span>{fixture.stage}</span>
        <span data-promptui-id="promptui-components-fixture-card-span-4" className="fixture-id">{fixture.id} · {fixture.status}</span>
      </div>
      <div data-promptui-id="promptui-components-fixture-card-div-5" className="fixture-teams max-w-7xl mx-auto px-4">
        <div data-promptui-id="promptui-components-fixture-card-div-6" className="fixture-team max-w-7xl mx-auto px-4"><TeamBadge name={fixture.teamA}/><b>{fixture.teamA}</b></div>
        <span data-promptui-id="promptui-components-fixture-card-span-9" className="versus">VS</span>
        <div data-promptui-id="promptui-components-fixture-card-div-10" className="fixture-team fixture-team-away max-w-7xl mx-auto px-4"><TeamBadge name={fixture.teamB}/><b>{fixture.teamB}</b></div>
      </div>
      <div data-promptui-id="promptui-components-fixture-card-div-13" className="fixture-details max-w-7xl mx-auto px-4">
        <span><CalendarDays size={16}/> {fixture.displayDate} · {fixture.time}</span>
        <span><MapPin size={16}/> {fixture.venue}</span>
      </div>
      <a data-promptui-id="promptui-components-fixture-card-a-18" href={officialUrl} target="_blank" rel="noreferrer" className="text-link official-match-link transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
        Open on Play-Cricket <span aria-hidden="true">↗</span>
      </a>
    </article>);
}
