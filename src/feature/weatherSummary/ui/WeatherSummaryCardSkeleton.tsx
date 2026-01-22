/**
 * @description 위치 날씨 카드 스켈레톤
 */
const WeatherSummaryCardSkeleton = () => {
    return (
        <article
            className="relative flex-1 animate-pulse card"
            aria-label="현재 위치 날씨 불러오는 중"
        >
            <header className="flex items-center justify-between gap-2 mt-5">
                <div className="space-y-2">
                    <div className="h-3 w-16 rounded bg-zinc-200" />
                    <div className="h-5 w-32 rounded bg-zinc-200 md:h-6 md:w-40" />
                </div>
                <div className="space-y-2 text-right">
                    <div className="h-9 w-20 rounded bg-zinc-200 md:h-10 md:w-24" />
                    <div className="h-3 w-32 rounded bg-zinc-200" />
                    <div className="h-3 w-20 rounded bg-zinc-200" />
                </div>
            </header>

            <section className="mt-4" aria-label="오늘 시간별 기온 로딩 중">
                <div className="h-3 w-24 rounded bg-zinc-200" />
                <ol className="mt-2 flex gap-3 overflow-x-auto p-2 pb-3">
                    {Array.from({ length: 4 }).map((_, idx) => (
                        <li key={idx}>
                            <div className="min-w-[80px] card-sm flex flex-col items-center justify-center gap-1.5">
                                <div className="flex flex-col gap-0.5">
                                    <div className="h-2.5 w-8 rounded bg-zinc-200" />
                                    <div className="h-3 w-10 rounded bg-zinc-200" />
                                </div>
                                <div className="h-5 w-8 rounded bg-zinc-200 mt-0.5" />
                                <div className="h-2.5 w-10 rounded bg-zinc-200" />
                            </div>
                        </li>
                    ))}
                </ol>
            </section>
        </article>
    )
}

export default WeatherSummaryCardSkeleton