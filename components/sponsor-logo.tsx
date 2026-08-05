import type { LogoCrop } from "../lib/tournament";
import { CroppedLogo } from "./cropped-logo";
export function SponsorLogo({ name, crop }: {
    name: string;
    crop: LogoCrop;
}) {
    return (<span data-promptui-id="promptui-components-sponsor-logo-span-1" className="sponsor-logo">
      <CroppedLogo crop={crop} label={name}/>
    </span>);
}
