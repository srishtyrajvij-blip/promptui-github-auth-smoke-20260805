import { teamByName } from "../lib/tournament";
import { CroppedLogo } from "./cropped-logo";
export function TeamBadge({ name, large = false }: {
    name: string;
    large?: boolean;
}) {
    const team = teamByName(name);
    const className = `${large ? "team-badge team-badge-large" : "team-badge"}${team ? " team-badge-logo" : ""}`;
    return (<span data-promptui-id="promptui-components-team-badge-span-1" className={className} style={{ "--team-accent": team?.accent ?? "#20c997" } as React.CSSProperties} aria-hidden={!team}>
      {team ? <CroppedLogo crop={team.logoCrop} label={team.name}/> : "ID"}
    </span>);
}
