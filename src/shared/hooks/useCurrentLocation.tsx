import { useState, useEffect } from "react";
import { useWeatherAction } from "../../feature/weatherSummary/model/weatherStore";
import { GEOLOCATION_ERROR_MESSAGE } from "../constants/constants";

/**
 * @description 현재 위치 정보 가져오기
 * @returns 현재 위치 정보
 */
export const useCurrentLocation = () => {
    const { setCoords } = useWeatherAction();
    const [errorCode, setErrorCode] = useState<number | null>(null);
    useEffect(() => {
        const getLocation = () => {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const coord = {
                        lat: Number(position.coords.latitude.toFixed(5)),
                        lon: Number(position.coords.longitude.toFixed(5)),
                    };
                    setCoords(coord);
                },
                (err) => {
                    setErrorCode(err.code);
                }
            );
        };
        getLocation();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);
    if (errorCode !== null) {
        throw new Error(GEOLOCATION_ERROR_MESSAGE[errorCode as keyof typeof GEOLOCATION_ERROR_MESSAGE]);
    }
    return null;
};