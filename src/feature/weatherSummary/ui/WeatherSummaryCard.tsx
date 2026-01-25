import { Suspense } from "react";
import WeatherSummaryCardContent from "@feature/weatherSummary/ui/WeatherSummaryCardContent";
import { useWeatherStore } from "@feature/weatherSummary/model/weatherStore";
import WeatherSummaryCardSkeleton from "@feature/weatherSummary/ui/WeatherSummaryCardSkeleton";
import WeatherSummaryCardEmpty from "@feature/weatherSummary/ui/WeatherSummaryCardEmpty";



/** 
 * @description 위치 날씨 카드
 */
const WeatherSummaryCard = () => {
    /** 위치 좌표 */
    const coords = useWeatherStore((state) => state.coords);
    /** 위치 좌표 유효성 검사 */
    const isCoordsValid = coords.lat !== null && coords.lon !== null;
    return (
        <section
            className="flex flex-col gap-4 md:flex-row"
            aria-labelledby="current-weather-heading"
        >
            {isCoordsValid ? (
                <Suspense fallback={<WeatherSummaryCardSkeleton />}>
                    <WeatherSummaryCardContent />
                </Suspense>
            ) : <WeatherSummaryCardEmpty />
            }
        </section>
    )
}

export default WeatherSummaryCard