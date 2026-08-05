import { PageHero } from "../../components/page-hero";
import { SiteFooter } from "../../components/site-footer";
import { SiteHeader } from "../../components/site-header";
import { venues } from "../../lib/tournament";
import { ArrowUpRight as _lr_ArrowUpRight, MapPin as _lr_MapPin, Navigation as _lr_Navigation } from 'lucide-react';
const ArrowUpRight = _lr_ArrowUpRight || (() => null);
const MapPin = _lr_MapPin || (() => null);
const Navigation = _lr_Navigation || (() => null);
export const metadata = { title: "Venues" };
export default function VenuesPage() {
    return (<>
      <SiteHeader />
      <main data-promptui-id="promptui-app-venues-page-main-2" className="max-w-7xl mx-auto px-4">
        <PageHero eyebrow="Three grounds" title="Your match-day map." copy="Plan the journey, confirm the venue and arrive at least 15 minutes before the toss."/>
        <section data-promptui-id="promptui-app-venues-page-section-4" className="section max-w-7xl mx-auto px-4">
          <div data-promptui-id="promptui-app-venues-page-div-5" className="site-shell venue-list max-w-7xl mx-auto px-4">
            {venues.map((venue, index) => (<article data-promptui-id="promptui-app-venues-page-article-6" className="venue-card max-w-7xl mx-auto px-4" key={venue.name}>
                <div data-promptui-id="promptui-app-venues-page-div-7" className="venue-map-art max-w-7xl mx-auto px-4">
                  <span data-promptui-id="promptui-app-venues-page-span-8" className="map-line line-a"/>
                  <span data-promptui-id="promptui-app-venues-page-span-9" className="map-line line-b"/>
                  <span data-promptui-id="promptui-app-venues-page-span-10" className="map-line line-c"/>
                  <MapPin />
                  <b>0{index + 1}</b>
                </div>
                <div data-promptui-id="promptui-app-venues-page-div-13" className="venue-copy max-w-7xl mx-auto px-4">
                  <p data-promptui-id="promptui-app-venues-page-p-14" className="eyebrow">{venue.matches} tournament matches</p>
                  <h2 data-promptui-id="promptui-app-venues-page-h2-15" className="font-semibold tracking-tight">{venue.name}</h2>
                  <p>{venue.address}</p>
                  <a data-promptui-id="promptui-app-venues-page-a-17" href={venue.map} target="_blank" rel="noreferrer" className="button button-primary transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">
                    <Navigation size={17}/> Get directions <ArrowUpRight size={16}/>
                  </a>
                </div>
              </article>))}
          </div>
        </section>
      </main>
      <SiteFooter />
    </>);
}
