import FavoriteCard from "@/feature/favorites/ui/FavoriteCard";
import LocationSearchBar from "@feature/location/ui/LocationSearchBar";
import WeatherSummaryCard from "@feature/weatherSummary/ui/WeatherSummaryCard";
import { useCurrentLocation } from "@shared/hooks/useCurrentLocation";

export default function Home() {
    /** 현재 위치 조회 */
    const { getLocation } = useCurrentLocation();
    return (
        <main className="min-h-screen bg-page" aria-label="날씨 홈 화면">
            <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
                <header className="mb-2">
                    <div className="flex items-center justify-between">
                        <div>
                            <h1 className="text-heading">
                                오늘의 날씨
                            </h1>
                            <p className="mt-1 text-description">
                                현재 위치와 즐겨찾는 장소의 날씨를 한눈에 확인하세요.
                            </p>
                        </div>
                        <button
                            onClick={getLocation}
                            className="btn"
                            aria-label="내 위치 새로고침"
                        >
                            내 위치
                        </button>
                    </div>
                </header>
                <LocationSearchBar />
                <WeatherSummaryCard />
                <FavoriteCard />
                <footer className="mt-8 pt-6 border-t border-zinc-200">
                    <p className="text-xs text-tertiary text-center">
                        기상청에서 제공하는 단기예보((구)동네예보) 정보를 활용하였습니다.
                    </p>
                </footer>
            </div>
        </main >
    );
}