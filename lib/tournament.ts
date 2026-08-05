export const playCricketUrl = "https://mkairidcup.play-cricket.com/";

export const playCricketLinks = {
  home: playCricketUrl,
  matches: `${playCricketUrl}Matches`,
  teams: `${playCricketUrl}Teams`,
  statistics: `${playCricketUrl}Statistics`,
} as const;

export type LogoCrop = readonly [x: number, y: number, width: number, height: number];

export type Team = {
  name: string;
  shortName: string;
  initials: string;
  accent: string;
  fixtures: number;
  logoCrop: LogoCrop;
};

export type Fixture = {
  id: string;
  date: string;
  displayDate: string;
  time: string;
  stage: "League" | "Semi-final" | "Final";
  venue: string;
  teamA: string;
  teamB: string;
  status: "UPCOMING" | "TBC";
  playCricketUrl?: string;
};

// Exact crops from the organiser-supplied team-announcement poster.
// The site reuses the supplied artwork instead of recreating club marks.
export const teams: Team[] = [
  { name: "MK AIR CC", shortName: "MK AIR", initials: "MA", accent: "#ff5b19", fixtures: 3, logoCrop: [110, 1140, 210, 185] },
  { name: "MK Stallions CC", shortName: "Stallions", initials: "MS", accent: "#20c997", fixtures: 3, logoCrop: [515, 1135, 220, 195] },
  { name: "MK Veterans", shortName: "Veterans", initials: "MV", accent: "#d6a94a", fixtures: 3, logoCrop: [960, 1135, 175, 185] },
  { name: "MK Veerans", shortName: "Veerans", initials: "VE", accent: "#2b8cff", fixtures: 3, logoCrop: [535, 1610, 195, 185] },
  { name: "MK Superkings CC", shortName: "Superkings", initials: "SK", accent: "#f4c542", fixtures: 3, logoCrop: [1345, 1135, 215, 190] },
  { name: "Rising Stars CC", shortName: "Rising Stars", initials: "RS", accent: "#7ed7ff", fixtures: 3, logoCrop: [520, 1370, 225, 195] },
  { name: "White House CC", shortName: "White House", initials: "WH", accent: "#e7e8ec", fixtures: 3, logoCrop: [115, 1370, 210, 195] },
  { name: "Eagle Glebe", shortName: "Eagle Glebe", initials: "EG", accent: "#e9bd57", fixtures: 3, logoCrop: [965, 1370, 185, 190] },
  { name: "Grumpy Monks", shortName: "Grumpy Monks", initials: "GM", accent: "#ec4b5f", fixtures: 3, logoCrop: [1345, 1370, 220, 195] },
  { name: "Friends United – FX Masters", shortName: "FUCC – FX", initials: "FU", accent: "#f26c54", fixtures: 3, logoCrop: [965, 1605, 195, 190] },
];

export const venues = [
  { name: "Westcroft Cricket Ground", address: "Cranborne Avenue, Westcroft, Milton Keynes MK4 4GB", short: "Westcroft", matches: 9, map: "https://www.google.com/maps/search/?api=1&query=Westcroft+Cricket+Ground+MK4+4GB" },
  { name: "Wingrave Sports & Social Club", address: "Winslow Road, Wingrave, Aylesbury HP22 4QQ", short: "Wingrave", matches: 6, map: "https://www.google.com/maps/search/?api=1&query=Wingrave+Sports+Social+Club+HP22+4QQ" },
  { name: "Emberton Cricket Ground", address: "Hulton Drive, Emberton MK46 5BS", short: "Emberton", matches: 1, map: "https://www.google.com/maps/search/?api=1&query=Emberton+Cricket+Ground+MK46+5BS" },
];

export const fixtures: Fixture[] = [
  { id: "L01", date: "2026-08-02T16:00:00+01:00", displayDate: "02 AUG", time: "16:00", stage: "League", venue: "Emberton", teamA: "White House CC", teamB: "Friends United – FX Masters", status: "UPCOMING" },
  { id: "L02", date: "2026-08-09T09:00:00+01:00", displayDate: "09 AUG", time: "09:00", stage: "League", venue: "Wingrave", teamA: "Rising Stars CC", teamB: "Eagle Glebe", status: "UPCOMING" },
  { id: "L03", date: "2026-08-09T11:30:00+01:00", displayDate: "09 AUG", time: "11:30", stage: "League", venue: "Westcroft", teamA: "MK Veterans", teamB: "MK Veerans", status: "UPCOMING" },
  { id: "L04", date: "2026-08-09T12:30:00+01:00", displayDate: "09 AUG", time: "12:30", stage: "League", venue: "Wingrave", teamA: "MK Stallions CC", teamB: "MK Superkings CC", status: "UPCOMING" },
  { id: "L05", date: "2026-08-09T16:00:00+01:00", displayDate: "09 AUG", time: "16:00", stage: "League", venue: "Westcroft", teamA: "Grumpy Monks", teamB: "MK Veterans", status: "UPCOMING" },
  { id: "L06", date: "2026-08-09T16:00:00+01:00", displayDate: "09 AUG", time: "16:00", stage: "League", venue: "Wingrave", teamA: "MK AIR CC", teamB: "Eagle Glebe", status: "UPCOMING" },
  { id: "L07", date: "2026-08-16T09:00:00+01:00", displayDate: "16 AUG", time: "09:00", stage: "League", venue: "Westcroft", teamA: "Rising Stars CC", teamB: "White House CC", status: "UPCOMING" },
  { id: "L08", date: "2026-08-16T09:00:00+01:00", displayDate: "16 AUG", time: "09:00", stage: "League", venue: "Wingrave", teamA: "MK Stallions CC", teamB: "Friends United – FX Masters", status: "UPCOMING" },
  { id: "L09", date: "2026-08-16T12:30:00+01:00", displayDate: "16 AUG", time: "12:30", stage: "League", venue: "Westcroft", teamA: "MK Veerans", teamB: "MK AIR CC", status: "UPCOMING" },
  { id: "L10", date: "2026-08-16T12:30:00+01:00", displayDate: "16 AUG", time: "12:30", stage: "League", venue: "Wingrave", teamA: "MK Veterans", teamB: "MK Superkings CC", status: "UPCOMING" },
  { id: "L11", date: "2026-08-23T09:00:00+01:00", displayDate: "23 AUG", time: "09:00", stage: "League", venue: "Westcroft", teamA: "Grumpy Monks", teamB: "Friends United – FX Masters", status: "UPCOMING" },
  { id: "L12", date: "2026-08-23T09:00:00+01:00", displayDate: "23 AUG", time: "09:00", stage: "League", venue: "Wingrave", teamA: "MK Superkings CC", teamB: "Rising Stars CC", status: "UPCOMING" },
  { id: "L13", date: "2026-08-23T12:30:00+01:00", displayDate: "23 AUG", time: "12:30", stage: "League", venue: "Westcroft", teamA: "Grumpy Monks", teamB: "Eagle Glebe", status: "UPCOMING" },
  { id: "L14", date: "2026-08-23T12:30:00+01:00", displayDate: "23 AUG", time: "12:30", stage: "League", venue: "Wingrave", teamA: "MK Veerans", teamB: "White House CC", status: "UPCOMING" },
  { id: "L15", date: "2026-08-23T16:00:00+01:00", displayDate: "23 AUG", time: "16:00", stage: "League", venue: "Westcroft", teamA: "MK Stallions CC", teamB: "MK AIR CC", status: "UPCOMING" },
  { id: "SF1", date: "2026-08-30T09:00:00+01:00", displayDate: "30 AUG", time: "09:00", stage: "Semi-final", venue: "Westcroft", teamA: "League Rank 1", teamB: "League Rank 4", status: "TBC" },
  { id: "SF2", date: "2026-08-30T12:30:00+01:00", displayDate: "30 AUG", time: "12:30", stage: "Semi-final", venue: "Westcroft", teamA: "League Rank 2", teamB: "League Rank 3", status: "TBC" },
  { id: "F", date: "2026-08-30T16:00:00+01:00", displayDate: "30 AUG", time: "16:00", stage: "Final", venue: "Westcroft", teamA: "SF1 Winner", teamB: "SF2 Winner", status: "TBC" },
];

export const sponsors = [
  { name: "FX Master", line: "Global Payments", tier: "Gold partner", logoCrop: [65, 1940, 335, 90] as LogoCrop },
  { name: "Elevenology", line: "The science of teaching", tier: "Gold partner", logoCrop: [490, 1940, 405, 90] as LogoCrop },
  { name: "TrustCV", line: "Career partner", tier: "Silver partner", logoCrop: [990, 1940, 275, 90] as LogoCrop },
  { name: "Young Engineers", line: "Education partner", tier: "Silver partner", logoCrop: [1320, 1940, 270, 90] as LogoCrop },
];

export const rules = [["100 balls", "per innings"], ["25 balls", "powerplay"], ["20 balls", "maximum per bowler"], ["10 balls", "before changing ends"]];

export function teamByName(name: string) {
  return teams.find((team) => team.name === name);
}

export function matchDayAnchor(displayDate: string) {
  return `day-${displayDate.toLowerCase().replace(/\s+/g, "-")}`;
}
