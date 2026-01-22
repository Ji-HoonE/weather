import { useState, useEffect, useCallback } from "react";
import { useWeatherAction } from "@feature/weatherSummary/model/weatherStore";
import { GEOLOCATION_ERROR_MESSAGE } from "@shared/constants/constants";

/**
 * @description 현재 위치 정보 가져오기
 * @returns 현재 위치 정보
 */
export const useCurrentLocation = () => {
    /** 위치 좌표 설정 */
    const { setCoords } = useWeatherAction();
    /** 에러 코드 */
    const [errorCode, setErrorCode] = useState<number | null>(null);

    /** 현재 위치 조회 */
    const getLocation = useCallback(() => {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const coord = {
                    lat: Number(position.coords.latitude.toFixed(5)),
                    lon: Number(position.coords.longitude.toFixed(5)),
                };
                setCoords(coord);
                setErrorCode(null);
            },
            (err) => {
                setErrorCode(err.code);
            }
        );
    }, []);
    /** 현재 위치 조회 */
    useEffect(() => {
        getLocation();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    /** 에러 코드 체크 */
    if (errorCode !== null) {
        throw new Error(GEOLOCATION_ERROR_MESSAGE[errorCode as keyof typeof GEOLOCATION_ERROR_MESSAGE]);
    }
    return { getLocation };
};