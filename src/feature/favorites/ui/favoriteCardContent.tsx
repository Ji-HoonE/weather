import type { IFavorite } from "@shared/type/type";

import useFavoritePlace from "../hooks/useFavoritePlace";
import { FaStar } from "react-icons/fa";
import { HiArrowRight } from "react-icons/hi";
import { HiPencil } from "react-icons/hi";
import useEditFavorite from "../hooks/useEditFavorite";
import { useNavigate } from "react-router";
import { WeatherUtil } from "@/shared/utils/weather.util";
import { useWeatherAction } from "@/feature/weatherSummary/model/weatherStore";

interface IWeatherInfo {
    currentTemp: number | null;
    currentSky: string | null;
    tempMax: number | null;
    tempMin: number | null;
    id: string | null;
}

interface FavoriteCardContentProps {
    favorite: IFavorite;
    weatherInfo: IWeatherInfo;
}
/**
 * @description 즐겨찾기 카드 컨텐츠
 */
const FavoriteCardContent = ({ favorite, weatherInfo }: FavoriteCardContentProps) => {
    const navigate = useNavigate();
    const { setCoords } = useWeatherAction();
    const { isEditing, editedName, inputRef, handleEditClick, handleSave, handleKeyDown, setEditedName } = useEditFavorite(favorite);
    const { isFavorite, handleToggleFavorite } = useFavoritePlace({
        coords: favorite.coords,
        locationName: favorite.name,
    });
    /** 즐겨찾기 날씨 상세정보 페이지 이동 */
    const handleDetailClick = () => {
        setCoords({
            lat: favorite.coords.lat,
            lon: favorite.coords.lon,
        });
        navigate(`/detail?lat=${favorite.coords.lat}&lon=${favorite.coords.lon}`);
    };

    return (
        <article
            className="relative w-full rounded-2xl border border-gray-200 bg-white p-3 shadow-sm"
        >
            <button
                onClick={handleToggleFavorite}
                className="absolute top-2 right-2 btn-icon z-10 cursor-pointer"
                aria-label={isFavorite ? "즐겨찾기 제거" : "즐겨찾기 추가"}
            >
                <FaStar className={`w-4 h-4 ${isFavorite ? "fill-yellow-400 text-yellow-400" : "text-quaternary"}`} />
            </button>
            <button
                onClick={handleDetailClick}
                className="absolute bottom-2 right-2 btn-icon z-10 cursor-pointer"
                aria-label="상세 정보 보기"
            >
                <HiArrowRight className="w-4 h-4 text-primary" />
            </button>
            <div className="flex flex-col gap-3 pr-8">
                <div className="flex items-center gap-2">
                    {isEditing ? (
                        <input
                            ref={inputRef}
                            type="text"
                            value={editedName}
                            onChange={(e) => setEditedName(e.target.value)}
                            onBlur={handleSave}
                            onKeyDown={handleKeyDown}
                            onClick={(e) => e.stopPropagation()}
                            className="flex-1 text-sm font-semibold text-primary bg-transparent border-b-2 border-blue-500 focus:outline-none"
                            maxLength={10}
                        />
                    ) : (
                        <>
                            <h2 className="flex-1 text-sm font-semibold text-primary line-clamp-2">
                                {favorite.name}
                            </h2>
                            <button
                                className="btn-icon text-primary hover:bg-hover"
                                aria-label="이름 수정"
                                onClick={handleEditClick}
                            >
                                <HiPencil className="w-4 h-4" />
                            </button>
                        </>
                    )}
                </div>
                <div className="flex flex-col gap-1" aria-label="현재 기온">
                    <p className={`text-2xl font-semibold text-primary ${WeatherUtil.getTemperatureColor(weatherInfo?.currentTemp ?? null)}`}>
                        {weatherInfo?.currentTemp}°
                    </p>
                    <p className="text-label">
                        {weatherInfo?.tempMin}° / {weatherInfo?.tempMax}°
                    </p>
                    <p className="mt-1 text-[11px] font-medium text-muted">{weatherInfo?.currentSky}</p>
                </div>
            </div>
        </article>
    );
};

export default FavoriteCardContent;