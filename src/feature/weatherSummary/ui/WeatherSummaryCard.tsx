import { Suspense } from "react";
import WeatherSummaryCardContent from "@feature/weatherSummary/ui/WeatherSummaryCardContent";
import { useWeatherStore } from "@feature/weatherSummary/model/weatherStore";
import WeatherSummaryCardSkeleton from "@feature/weatherSummary/ui/WeatherSummaryCardSkeleton";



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
            ) : <article
                className="relative flex-1 card"
                aria-label="현재 위치 날씨"
            >
                <div className="flex items-center justify-center py-16 md:py-20">
                    <p className="text-body text-secondary">해당 장소의 정보가 제공되지 않습니다.</p>
                </div>
            </article>
            }
        </section>
    )
}

export default WeatherSummaryCard