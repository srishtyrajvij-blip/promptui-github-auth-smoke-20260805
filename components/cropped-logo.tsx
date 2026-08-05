import type { LogoCrop } from "../lib/tournament";
const POSTER_WIDTH = 1638;
const POSTER_HEIGHT = 2048;
export function CroppedLogo({ crop, label }: {
    crop: LogoCrop;
    label: string;
}) {
    const [x, y, width, height] = crop;
    return (<svg data-promptui-id="promptui-components-cropped-logo-svg-1" className="cropped-logo" viewBox={`${x} ${y} ${width} ${height}`} role="img" aria-label={`${label} logo`} preserveAspectRatio="xMidYMid meet">
      <title>{label} logo</title>
      <image data-promptui-id="promptui-components-cropped-logo-image-3" href="/media/id-cup-teams.jpeg" width={POSTER_WIDTH} height={POSTER_HEIGHT} preserveAspectRatio="none"/>
    </svg>);
}
