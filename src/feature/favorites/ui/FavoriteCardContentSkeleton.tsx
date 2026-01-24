/**
 * @description 즐겨찾기 카드 컨텐츠 스켈레톤
 */
const FavoriteCardContentSkeleton = () => {
    return (
        <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:gap-3">
            {Array.from({ length: 3 }).map((_, idx) => (
                <div key={idx} className="w-full md:w-[calc(33.333%-8px)]">
                    <article
                        className="relative w-full rounded-2xl border border-gray-200 bg-white p-3 shadow-sm animate-pulse"
                        aria-label="즐겨찾기 카드 불러오는 중"
                    >
                        <div className="absolute top-2 right-2 w-4 h-4 rounded bg-zinc-200" />
                        <div className="absolute bottom-2 right-2 w-4 h-4 rounded bg-zinc-200" />
                        <div className="flex flex-col gap-3 pr-8">
                            <div className="flex items-center gap-2">
                                <div className="flex-1 h-4 w-24 rounded bg-zinc-200" />
                                <div className="w-4 h-4 rounded bg-zinc-200" />
                            </div>
                            <div className="flex flex-col gap-1">
                                <div className="h-8 w-16 rounded bg-zinc-200" />
                                <div className="h-4 w-20 rounded bg-zinc-200" />
                                <div className="mt-1 h-3 w-16 rounded bg-zinc-200" />
                            </div>
                        </div>
                    </article>
                </div>
            ))}
        </div>
    );
};

export default FavoriteCardContentSkeleton;
