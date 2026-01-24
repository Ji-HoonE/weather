import { useWeatherAction } from "@feature/weatherSummary/model/weatherStore";
import { useCallback, useEffect } from "react";

/**
 * @description 현재 위치 정보 가져오기
 * @returns 현재 위치 정보
 */
export const useCurrentLocation = () => {
    /** 위치 좌표 설정 */
    const { setCoords } = useWeatherAction();
    /** 현재 위치 조회 */
    const getLocation = useCallback(() => {
        if (!navigator.geolocation) {
            return;
        }
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coord = {
                    lat: Number(position.coords.latitude.toFixed(5)),
                    lon: Number(position.coords.longitude.toFixed(5)),
                };
                setCoords(coord);
            },
            (err) => {
                setCoords({ lat: null, lon: null });
                console.error(err);
            }
        );
    }, [setCoords]);

    useEffect(() => {
        getLocation();
    }, [getLocation]);

    return { getLocation };
};