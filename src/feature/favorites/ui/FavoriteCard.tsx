import { Suspense } from "react";
import { useFavoriteStore } from "@feature/favorites/model/favoriteStore";
import FavoriteCardContentSkeleton from "@feature/favorites/ui/FavoriteCardContentSkeleton";
import FavoriteCardContentList from "@feature/favorites/ui/FavoriteCardContentList";

/**
 * @description 즐겨찾기 카드
 */
const FavoriteCard = () => {
    const favorites = useFavoriteStore((state) => state.favorites);

    return (
        <section className="mt-4 card" aria-label="즐겨찾기">
            <header className="mb-3">
                <h2 className="text-subheading">즐겨찾기</h2>
                <p className="text-description">* 최대 6개까지 등록할 수 있습니다.</p>
            </header>
            {favorites.length === 0 ? (
                <div className="flex items-center justify-center py-12 min-h-[200px]">
                    <p className="text-secondary text-sm">저장된 즐겨찾기 내역이 없습니다</p>
                </div>
            ) : (
                <Suspense fallback={<FavoriteCardContentSkeleton />}>
                    <FavoriteCardContentList favorites={favorites} />
                </Suspense>
            )}
        </section>
    );
};

export default FavoriteCard;