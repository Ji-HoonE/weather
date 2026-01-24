import { Suspense } from "react";
import { useSearchParams, useNavigate } from "react-router";
import WeatherSummaryCardSkeleton from "./WeatherSummaryCardSkeleton";
import WeatherSummaryCardContent from "./WeatherSummaryCardContent";
import WeatherSummaryCardEmpty from "./WeatherSummaryCardEmpty";


/**
 * @description 날씨 상세 페이지
 */
const WeatherSummaryDetailCard = () => {
    const [searchParams] = useSearchParams();
    const navigate = useNavigate();
    const lat = searchParams.get("lat");
    const lon = searchParams.get("lon");

    const isCoordsValid = lat !== null && lon !== null;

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
                {isCoordsValid ? (
                    <Suspense fallback={<WeatherSummaryCardSkeleton />}>
                        <WeatherSummaryCardContent />
                    </Suspense>
                ) : (
                    <WeatherSummaryCardEmpty />
                )}
            </div>
        </main>
    );
};



export default WeatherSummaryDetailCard;