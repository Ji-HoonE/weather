/**
 * @description 위치 날씨 정보가 없을 때 표시하는 컴포넌트
 */
const WeatherSummaryCardEmpty = () => {
    return (
        <article
            className="relative flex-1 card"
            aria-label="현재 위치 날씨"
        >
            <div className="flex items-center justify-center py-16 md:py-20">
                <p className="text-body text-secondary">해당 장소의 정보가 제공되지 않습니다.</p>
            </div>
        </article>
    )
}

export default WeatherSummaryCardEmpty;