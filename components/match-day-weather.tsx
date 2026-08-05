import { Cloud as _lr_Cloud, CloudFog as _lr_CloudFog, CloudLightning as _lr_CloudLightning, CloudRain as _lr_CloudRain, CloudSun as _lr_CloudSun, Sun as _lr_Sun, Wind as _lr_Wind } from 'lucide-react';
const Cloud = _lr_Cloud || (() => null);
const CloudFog = _lr_CloudFog || (() => null);
const CloudLightning = _lr_CloudLightning || (() => null);
const CloudRain = _lr_CloudRain || (() => null);
const CloudSun = _lr_CloudSun || (() => null);
const Sun = _lr_Sun || (() => null);
const Wind = _lr_Wind || (() => null);
type MatchDay = {
    date: string;
    label: string;
};
type DailyForecast = {
    time: string[];
    weather_code: number[];
    temperature_2m_max: number[];
    temperature_2m_min: number[];
    precipitation_probability_max: number[];
    wind_speed_10m_max: number[];
};
type WeatherResponse = {
    current?: {
        temperature_2m: number;
        weather_code: number;
        wind_speed_10m: number;
    };
    daily?: DailyForecast;
};
const WEATHER_URL = "https://api.open-meteo.com/v1/forecast?latitude=52.0406&longitude=-0.7594&current=temperature_2m,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max,wind_speed_10m_max&timezone=Europe%2FLondon&forecast_days=16";
function weatherLabel(code: number) {
    if (code === 0)
        return "Clear";
    if (code <= 3)
        return "Partly cloudy";
    if (code <= 48)
        return "Foggy";
    if (code <= 67)
        return "Rain";
    if (code <= 77)
        return "Snow";
    if (code <= 82)
        return "Showers";
    if (code <= 86)
        return "Snow showers";
    return "Thunderstorms";
}
function WeatherIcon({ code }: {
    code: number;
}) {
    const props = { "aria-hidden": true as const };
    if (code === 0)
        return <Sun {...props}/>;
    if (code <= 2)
        return <CloudSun {...props}/>;
    if (code === 3)
        return <Cloud {...props}/>;
    if (code <= 48)
        return <CloudFog {...props}/>;
    if (code <= 86)
        return <CloudRain {...props}/>;
    return <CloudLightning {...props}/>;
}
async function getWeather(): Promise<WeatherResponse | null> {
    try {
        const response = await fetch(WEATHER_URL, { next: { revalidate: 1800 } });
        if (!response.ok)
            return null;
        return (await response.json()) as WeatherResponse;
    }
    catch {
        return null;
    }
}
function rounded(value: number | undefined, suffix = "") {
    return typeof value === "number" ? `${Math.round(value)}${suffix}` : "—";
}
export async function MatchDayWeather({ days }: {
    days: MatchDay[];
}) {
    const weather = await getWeather();
    const daily = weather?.daily;
    const current = weather?.current;
    return (<section data-promptui-id="promptui-components-match-day-weather-section-7" className="weather-panel max-w-7xl mx-auto px-4" aria-labelledby="weather-heading">
      <header data-promptui-id="promptui-components-match-day-weather-header-8" className="weather-panel-head max-w-7xl mx-auto px-4">
        <div data-promptui-id="promptui-components-match-day-weather-div-9" className="max-w-7xl mx-auto px-4">
          <p data-promptui-id="promptui-components-match-day-weather-p-10" className="eyebrow">Milton Keynes forecast</p>
          <h2 data-promptui-id="promptui-components-match-day-weather-h2-11" id="weather-heading" className="font-semibold tracking-tight">Match-day weather</h2>
          <p>Live forecast refreshed every 30 minutes. Longer-range match days appear when they enter the 16-day window.</p>
        </div>
        {current && (<div data-promptui-id="promptui-components-match-day-weather-div-13" className="weather-now max-w-7xl mx-auto px-4" aria-label="Current Milton Keynes weather">
            <WeatherIcon code={current.weather_code}/>
            <span><b>{rounded(current.temperature_2m, "°")}</b><small>{weatherLabel(current.weather_code)}</small></span>
          </div>)}
      </header>

      {daily ? (<div data-promptui-id="promptui-components-match-day-weather-div-18" className="weather-days max-w-7xl mx-auto px-4">
          {days.map((day) => {
                const isoDate = day.date.slice(0, 10);
                const index = daily.time.indexOf(isoDate);
                const available = index >= 0;
                return (<article data-promptui-id="promptui-components-match-day-weather-article-19" className={available ? "weather-day" : "weather-day weather-day-pending"} key={isoDate}>
                <div data-promptui-id="promptui-components-match-day-weather-div-20" className="weather-day-title max-w-7xl mx-auto px-4">
                  {available ? <WeatherIcon code={daily.weather_code[index]}/> : <CloudSun aria-hidden="true"/>}
                  <span><b>{day.label}</b><small>{available ? weatherLabel(daily.weather_code[index]) : "Forecast opens soon"}</small></span>
                </div>
                {available ? (<dl>
                    <div data-promptui-id="promptui-components-match-day-weather-div-27" className="max-w-7xl mx-auto px-4"><dt>High / low</dt><dd>{rounded(daily.temperature_2m_max[index], "°")} / {rounded(daily.temperature_2m_min[index], "°")}</dd></div>
                    <div data-promptui-id="promptui-components-match-day-weather-div-30" className="max-w-7xl mx-auto px-4"><dt>Rain chance</dt><dd>{rounded(daily.precipitation_probability_max[index], "%")}</dd></div>
                    <div data-promptui-id="promptui-components-match-day-weather-div-33" className="max-w-7xl mx-auto px-4"><dt><Wind aria-hidden="true"/> Wind</dt><dd>{rounded(daily.wind_speed_10m_max[index], " km/h")}</dd></div>
                  </dl>) : (<p>Check back 16 days before the fixture.</p>)}
              </article>);
            })}
        </div>) : (<div data-promptui-id="promptui-components-match-day-weather-div-38" className="weather-unavailable max-w-7xl mx-auto px-4">
          <CloudRain aria-hidden="true"/>
          <p><b>Forecast temporarily unavailable.</b><span>Fixtures and official Play-Cricket links remain available below.</span></p>
        </div>)}

      <p data-promptui-id="promptui-components-match-day-weather-p-43" className="weather-credit">
        Forecast by <a data-promptui-id="promptui-components-match-day-weather-a-44" href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="transition-colors transition-all duration-200 hover:opacity-90 active:opacity-95">Open-Meteo</a>. Conditions can change—check again before travelling.
      </p>
    </section>);
}
