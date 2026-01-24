import { Suspense } from "react";
import { useNavigate } from "react-router";
import WeatherSummaryCardSkeleton from "./WeatherSummaryCardSkeleton";
import WeatherSummaryDetailCardContent from "./WeatherSummaryDetailCardContent";


/**
 * @description 날씨 상세 페이지
 */
const WeatherSummaryDetailCard = () => {
    const navigate = useNavigate();
    return (
        <main className="min-h-screen bg-page">
            <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
                <header className="mb-2">
                    <button
                        onClick={() => navigate(-1)}
                        className="mb-4 text-body text-secondary hover:text-primary transition-colors"
                    >
                        ← 뒤로가기
                    </button>
                    <h1 className="text-heading">
                        날씨 상세
                    </h1>
                </header>
                <Suspense fallback={<WeatherSummaryCardSkeleton />}>
                    <WeatherSummaryDetailCardContent />
                </Suspense>
            </div>
        </main>
    );
};



export default WeatherSummaryDetailCard;