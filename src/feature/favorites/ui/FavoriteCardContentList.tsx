import type { IFavorite } from "@/shared/type/type";
import { useGetFavoriteWeatherInfo } from "@feature/favorites/model/favorite.query";
import FavoriteCardContent from "./FavoriteCardContent";

const FavoriteCardContentList = ({ favorites }: { favorites: IFavorite[] }) => {
    const weatherQueries = useGetFavoriteWeatherInfo(favorites);

    return (
        <div className="flex flex-col gap-4 md:flex-row md:flex-wrap md:gap-3">
            {favorites.map((favorite, index) => (
                <div key={favorite.id} className="w-full md:w-[calc(33.333%-8px)]">
                    <FavoriteCardContent
                        favorite={favorite}
                        weatherInfo={weatherQueries[index].data}
                    />
                </div>
            ))}
        </div>
    );
};

export default FavoriteCardContentList;