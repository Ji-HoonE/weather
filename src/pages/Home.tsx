import LocationSearchBar from "../feature/location/ui/LocationSearchBar";
import { useCurrentLocation } from "../shared/hooks/useCurrentLocation";

export default function Home() {
    useCurrentLocation();
    return (
        <main className="min-h-screen bg-zinc-50" aria-label="날씨 홈 화면">
            <div className="mx-auto flex max-w-5xl flex-col gap-6 px-4 py-6 md:px-6 md:py-8">
                <header className="mb-2">
                    <h1 className="text-lg font-semibold text-zinc-900 md:text-xl">
                        오늘의 날씨
                    </h1>
                    <p className="mt-1 text-xs text-zinc-600 md:text-sm">
                        현재 위치와 즐겨찾는 장소의 날씨를 한눈에 확인하세요.
                    </p>
                </header>
                <LocationSearchBar />
            </div>
        </main>
    );
}