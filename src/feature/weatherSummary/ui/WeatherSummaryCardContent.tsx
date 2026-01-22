import { useWeatherStore } from "../model/weatherStore";
import { useGetCurrentWeatherInfo } from "../model/weather.query";
import { DistrictUtil } from "@shared/utils/district.util";
import { useMemo } from "react";



/**
 * @description 위치 날씨 카드 컨텐츠
 */
const WeatherSummaryCardContent = () => {
    /** 위치 좌표 */
    const coords = useWeatherStore((state) => state.coords);
    /** 날씨 데이터 */
    const { data } = useGetCurrentWeatherInfo(coords);
    /** 지역 이름 */
    const locationName = useMemo(() => {
        const districtInfo = DistrictUtil.getDistrictByLatLon(coords.lat, coords.lon);
        return DistrictUtil.getLocationName(districtInfo);
    }, [coords.lat, coords.lon]);

    return (
        <article
            className="relative flex-1 card"
            aria-label="현재 위치 날씨"
        >
            <header className="flex items-center justify-between gap-2 mt-5">
                <div>
                    <p className="text-label">현재 위치</p>
                    <h2
                        id="current-weather-heading"
                        className="text-heading mt-1"
                    >
                        {locationName}
                    </h2>
                </div>
                <div className="text-right" aria-label="현재 기온">
                    <p className="text-3xl font-semibold text-primary md:text-4xl">
                        {data?.currentTemp ?? "--"}°
                    </p>
                    <p className="mt-1 text-label">
                        최저 {data?.tempMin ?? "--"}° / 최고 {data?.tempMax ?? "--"}°
                    </p>
                    <p className="mt-1 text-label">{data?.currentSky}</p>
                </div>
            </header>
            <section className="mt-4" aria-label="오늘 시간별 기온">
                <h3 className="text-xs font-medium text-secondary">시간대별 기온</h3>
                <ol className="mt-2 flex gap-3 overflow-x-auto p-2 pb-3">
                    {data?.hourly.map((h, index) => (
                        <li
                            key={`${h?.date}-${h?.time}-${index}`}
                            className="min-w-[80px] card-sm text-center flex flex-col items-center justify-center gap-1.5"
                        >
                            <div className="flex flex-col gap-0.5">
                                <p className="text-caption font-medium leading-tight">{h?.date}</p>
                                <p className="text-xs font-semibold text-muted leading-tight">{h?.time}</p>
                            </div>
                            <p className="text-lg font-bold text-primary mt-0.5">{h?.temp}°</p>
                            <p className="text-caption leading-tight">{h?.description}</p>
                        </li>
                    ))}
                </ol>
            </section>
        </article>
    );
};

export default WeatherSummaryCardContent;