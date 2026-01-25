import { useWeatherStore } from "@feature/weatherSummary/model/weatherStore";
import { useGetCurrentWeatherInfo } from "@feature/weatherSummary/model/weather.query";
import { DistrictUtil } from "@shared/utils/district.util";
import { useMemo } from "react";
import { FaStar } from "react-icons/fa";
import { WeatherUtil } from "@/shared/utils/weather.util";
import useFavoritePlace from "@feature/favorites/hooks/useFavoritePlace";
import WeatherSummaryCardEmpty from "./WeatherSummaryCardEmpty";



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

    /** 즐겨찾기 관련 */
    const { isFavorite, handleToggleFavorite } = useFavoritePlace({
        coords,
        locationName,
    });

    const currentTempColor = WeatherUtil.getTemperatureColor(data?.currentTemp ?? null);

    return (
        data ? <article
            className="card min-w-0 max-w-full overflow-hidden"
            aria-label="현재 위치 날씨"
        >
            <button
                onClick={handleToggleFavorite}
                className="absolute top-2 right-2 btn-icon cursor-pointer"
                aria-label={isFavorite ? "즐겨찾기 제거" : "즐겨찾기 추가"}
            >
                <FaStar className={`w-4 h-4 ${isFavorite ? "fill-yellow-400 text-yellow-400" : "text-quaternary"}`} />
            </button>
            <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-2 mt-5">
                <div>
                    <p className="text-label">현재 위치</p>
                    <h2
                        id="current-weather-heading"
                        className="text-heading mt-1"
                    >
                        {locationName}
                    </h2>
                </div>
                <div className="text-left md:text-right" aria-label="현재 기온">
                    <p className={`text-3xl font-semibold md:text-4xl ${currentTempColor}`}>
                        {data?.currentTemp ?? "--"}°
                    </p>
                    <p className="mt-1 text-label">
                        최저 {data?.tempMin ?? "--"}° / 최고 {data?.tempMax ?? "--"}°
                    </p>
                    <p className="mt-1 text-label">{data?.currentSky}</p>
                </div>
            </header>
            <section className="mt-6 overflow-hidden" aria-label="오늘 시간별 기온">
                <h3 className="mb-2 text-sm font-semibold text-secondary">
                    시간대별 기온
                </h3>
                <div className="relative -mx-4 overflow-x-auto overflow-y-hidden px-4 pb-4 md:mx-0 md:px-0 scrollbar-hide w-full">
                    <ol className="flex gap-3 w-max">
                        {data?.hourly.map((h, index) => {
                            const tempColor = WeatherUtil.getTemperatureColor(h?.temp);
                            return (
                                <li
                                    key={`${h?.date}-${h?.time}-${index}`}
                                    className="flex w-[92px] flex-shrink-0 flex-col items-center card-sm rounded-2xl border border-gray-200 bg-white px-2.5 py-3"
                                >
                                    <p className="text-[10px] font-medium text-tertiary">
                                        {h?.date}
                                    </p>
                                    <p className="mt-0.5 text-xs font-semibold text-secondary">
                                        {h?.time}
                                    </p>
                                    <p className={`mt-2 text-xl font-bold ${tempColor}`}>
                                        {h?.temp ?? "--"}°
                                    </p>
                                    <p className="mt-1 text-[11px] font-medium text-muted">
                                        {h?.description}
                                    </p>
                                </li>
                            );
                        })}
                    </ol>
                </div>
            </section>
        </article> : <WeatherSummaryCardEmpty />

    );
};

export default WeatherSummaryCardContent;