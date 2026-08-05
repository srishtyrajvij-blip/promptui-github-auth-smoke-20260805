export function PageHero({ eyebrow, title, copy, }: {
    eyebrow: string;
    title: string;
    copy: string;
}) {
    return (<section data-promptui-id="promptui-components-page-hero-section-1" className="page-hero max-w-7xl mx-auto px-4">
      <div data-promptui-id="promptui-components-page-hero-div-2" className="site-shell max-w-7xl mx-auto px-4">
        <p data-promptui-id="promptui-components-page-hero-p-3" className="eyebrow">{eyebrow}</p>
        <h1 data-promptui-id="promptui-components-page-hero-h1-4" className="font-semibold tracking-tight">{title}</h1>
        <p>{copy}</p>
      </div>
    </section>);
}
