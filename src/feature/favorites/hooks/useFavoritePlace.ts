import { useMemo } from "react";
import { useFavoriteAction, useFavoriteStore } from "@feature/favorites/model/favoriteStore";
import type { ICoordinate } from "@shared/type/type";
import { DistrictUtil } from "@/shared/utils/district.util";

interface UseFavoritePlaceParams {
    coords: ICoordinate;
    locationName: string;
}

/**
 * @description 좌표 기반 즐겨찾기 토글 훅
 * @param coords - 위치 좌표
 * @param locationName - 지역 이름
 */
const useFavoritePlace = ({ coords, locationName }: UseFavoritePlaceParams) => {
    const favorites = useFavoriteStore((state) => state.favorites);
    const { addFavorite, removeFavorite } = useFavoriteAction();
    /** 즐겨찾기 ID 생성 - 행정구역 코드 기반 */
    const favoriteId = useMemo(() => {
        if (coords.lat === null || coords.lon === null) return null;
        return DistrictUtil.getDistrictCodeByLatLon(coords.lat, coords.lon);
    }, [coords.lat, coords.lon]);

    /** 즐겨찾기 여부 확인 */
    const isFavorite = favoriteId ? favorites.some((f) => f.id === favoriteId) : false;

    /** 즐겨찾기 토글 핸들러 */
    const handleToggleFavorite = () => {
        if (!favoriteId || !locationName || coords.lat === null || coords.lon === null) return;
        if (isFavorite) {
            removeFavorite(favoriteId);
        } else {
            if (favorites.length >= 6) {
                alert("즐겨찾기는 최대 6개까지 등록할 수 있습니다.");
                return;
            };
            addFavorite({
                id: favoriteId,
                name: locationName,
                coords: {
                    lat: coords.lat,
                    lon: coords.lon,
                },
            });
        }
    };
    return {
        favoriteId,
        isFavorite,
        handleToggleFavorite,
    };
};

export default useFavoritePlace;
