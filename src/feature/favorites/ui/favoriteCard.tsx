import { useFavoriteStore } from "../model/favoriteStore";
import FavoriteCardContent from "./favoriteCardContent";

/**
 * @description 즐겨찾기 카드
 */
const FavoriteCard = () => {
    const favorites = useFavoriteStore((state) => state.favorites);
    return (
        <section className="mt-4 card p-4 md:p-5" aria-label="즐겨찾기">
            <h2 className="text-subheading mb-3">즐겨찾기</h2>
            {favorites.length === 0 ? (
                <div className="flex items-center justify-center py-12 min-h-[200px]">
                    <p className="text-secondary text-sm">저장된 즐겨찾기 내역이 없습니다</p>
                </div>
            ) : (
                <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:gap-3">
                    {favorites.map((favorite) => (
                        <div key={favorite.id} className="w-full md:w-[calc(33.333%-8px)]">
                            <FavoriteCardContent favorite={favorite} />
                        </div>
                    ))}
                </div>
            )}
        </section>
    );
};

export default FavoriteCard;