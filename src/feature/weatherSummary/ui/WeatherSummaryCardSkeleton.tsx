/**
 * @description 위치 날씨 카드 스켈레톤
 */
const WeatherSummaryCardSkeleton = () => {
    return (
        <article
            className="relative flex-1 animate-pulse card"
            aria-label="현재 위치 날씨 불러오는 중"
        >
            <header className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 md:gap-2 mt-5">
                <div className="space-y-2">
                    <div className="h-3 w-16 rounded bg-zinc-200" />
                    <div className="h-5 w-32 rounded bg-zinc-200 md:h-6 md:w-40" />
                </div>
                <div className="space-y-2 text-left md:text-right">
                    <div className="h-9 w-20 rounded bg-zinc-200 md:h-10 md:w-24" />
                    <div className="h-3 w-32 rounded bg-zinc-200" />
                    <div className="h-3 w-20 rounded bg-zinc-200" />
                </div>
            </header>

            <section className="mt-4" aria-label="오늘 시간별 기온 로딩 중">
                <div className="h-3 w-24 rounded bg-zinc-200 md:h-3.5" />
                <ol className="mt-2 flex gap-2 md:gap-3 overflow-x-auto p-2 pb-3 scrollbar-hide">
                    {Array.from({ length: 9 }).map((_, idx) => (
                        <li key={idx}>
                            <div className="min-w-[90px] md:min-w-[80px] flex-shrink-0 rounded-xl p-2.5 md:p-3 bg-zinc-50 flex flex-col items-center justify-center gap-1.5 md:gap-2 shadow-sm">
                                <div className="flex flex-col gap-0.5 w-full">
                                    <div className="h-3 md:h-2.5 w-12 rounded bg-zinc-200" />
                                    <div className="h-4 md:h-3.5 w-14 rounded bg-zinc-200" />
                                </div>
                                <div className="h-6 md:h-7 w-14 rounded bg-zinc-200 mt-1" />
                                <div className="h-3 md:h-2.5 w-16 rounded bg-zinc-200" />
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </article>
    )
}

export default WeatherSummaryCardSkeleton