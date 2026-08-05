import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

const source = await readFile(new URL("../lib/tournament.ts", import.meta.url), "utf8");
const fixturePage = await readFile(new URL("../app/fixtures/page.tsx", import.meta.url), "utf8");
const teamBadge = await readFile(new URL("../components/team-badge.tsx", import.meta.url), "utf8");
const rootLayout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
const globalStyles = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");
const homePage = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
const weather = await readFile(new URL("../components/match-day-weather.tsx", import.meta.url), "utf8");

test("seeds the complete tournament field", () => assert.equal((source.match(/fixtures: 3/g) ?? []).length, 10));
test("seeds all league and knockout fixtures", () => {
  assert.equal((source.match(/id: "L\d+"/g) ?? []).length, 15);
  assert.match(source, /id: "SF1"/);
  assert.match(source, /id: "SF2"/);
  assert.match(source, /id: "F"/);
});
test("keeps Play-Cricket as the official public destination", () => {
  assert.match(source, /https:\/\/mkairidcup\.play-cricket\.com\//);
  assert.match(source, /matches:.*Matches/);
  assert.match(source, /statistics:.*Statistics/);
  assert.doesNotMatch(fixturePage, /iframe/i);
});
test("maps supplied logos for every team and sponsor", () => {
  assert.equal((source.match(/fixtures: 3, logoCrop:/g) ?? []).length, 10);
  assert.equal((source.match(/tier: ".+ partner", logoCrop:/g) ?? []).length, 4);
  assert.match(teamBadge, /CroppedLogo/);
});
test("provides mobile match-day navigation", () => {
  assert.match(fixturePage, /match-day-jump/);
  assert.match(fixturePage, /Fixtures & results/);
  assert.match(fixturePage, /Statistics/);
});

test("keeps supplied artwork contained across breakpoints", () => {
  assert.match(globalStyles, /\.poster-frame \{[^}]*overflow: hidden/);
  assert.match(globalStyles, /\.team-badge \{[^}]*width: 38px; height: 38px/);
  assert.match(globalStyles, /\.team-badge-large \{ width: 48px; height: 48px/);
  assert.match(globalStyles, /\.team-badge-logo \{[^}]*padding: 3px;[^}]*border-radius: 10px/);
  assert.match(globalStyles, /\.fixture-teams b \{[^}]*overflow-wrap: normal; word-break: normal/);
  assert.match(globalStyles, /\.team-card > \.team-card-arrow/);
  assert.doesNotMatch(globalStyles, /\.team-card svg \{/);
  assert.doesNotMatch(globalStyles, /transform: scale\(\.82\)/);
  assert.match(globalStyles, /\.poster-frame \{[^}]*aspect-ratio: 1638 \/ 2048/);
  assert.match(globalStyles, /\.poster-frame img \{ object-fit: contain/);
  assert.match(globalStyles, /\.sponsor-grid \{[^}]*gap: 1px/);
  assert.match(globalStyles, /\.sponsor-logo \{[^}]*width: min\(155px, 82%\);[^}]*height: 40px/);
});

test("does not duplicate sponsor names and keeps the mobile watermark clear of controls", () => {
  assert.doesNotMatch(homePage, /sponsor-name/);
  assert.match(homePage, /team-card-arrow/);
  assert.match(globalStyles, /@media \(max-width: 600px\)[\s\S]*?\.promptui-watermark \{[\s\S]*?position: static/);
});

test("shows the PromptUI attribution on every page", () => {
  assert.match(rootLayout, /Built with <strong>PromptUI<\/strong>/);
  assert.match(rootLayout, /https:\/\/promptui\.co\?ref=badge/);
  assert.match(rootLayout, /promptui-watermark/);
});


test("provides key-free responsive Milton Keynes weather", () => {
  assert.match(fixturePage, /MatchDayWeather/);
  assert.match(weather, /api\.open-meteo\.com\/v1\/forecast/);
  assert.match(weather, /forecast_days=16/);
  assert.match(weather, /revalidate: 1800/);
  assert.match(weather, /Forecast opens soon/);
  assert.match(globalStyles, /\.weather-days \{[^}]*grid-template-columns: repeat\(5/);
  assert.match(globalStyles, /scroll-snap-type: x mandatory/);
});
