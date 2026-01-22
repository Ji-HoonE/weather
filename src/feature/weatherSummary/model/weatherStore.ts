import { create } from "zustand";
import { useShallow } from "zustand/react/shallow";
import type { ICoordinate } from "@shared/type/type";

interface IWeatherState {
    coords: ICoordinate;
    setCoords: (coords: ICoordinate | null) => void;
}
/**
 * @description 날씨 관련 정보 스토어
 */
export const useWeatherStore = create<IWeatherState>((set) => ({
    coords: {
        lat: null,
        lon: null,
    },
    setCoords: (coords) => {
        if (coords === null) {
            set({
                coords: {
                    lat: null,
                    lon: null,
                },
            }); return;
        }
        set({
            coords: {
                lat: coords.lat,
                lon: coords.lon,
            },
        });
    },
}));
/**
 * @description 날씨 스토어의 액션만 선택하는 훅
 */
export const useWeatherAction = () => {
    return useWeatherStore(
        useShallow((state) => ({
            setCoords: state.setCoords,
        }))
    );
};
