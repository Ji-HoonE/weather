import { ApiHelper } from "./api.base";
import { WeatherUtil } from "@shared/utils/weather.util";
import type { ICoordinate } from "@shared/type/type";
import { WEATHER_API_NUMOFROWS } from "@shared/constants/constants";
import type { WeatherApiResponse } from "@feature/weatherSummary/model/weather.type";
export const WeatherApi = {
    /**
     * @param coordinate 격자 좌표 정보 (nx, ny)
     * @returns 현재 위치 날씨 정보 (초단기예보)
     */
    getCurrentWeather: async (coordinate: ICoordinate) => {
        try {
            const { baseDate, baseTime } = WeatherUtil.getBaseDateTimeForCurrentHour(new Date());
            const { nx, ny } = WeatherUtil.convertToGrid(coordinate.lat, coordinate.lon);
            const res = await ApiHelper.get<WeatherApiResponse>(
                `/getVilageFcst?serviceKey=${encodeURIComponent(import.meta.env.VITE_API_KEY)}` +
                `&pageNo=1&numOfRows=${WEATHER_API_NUMOFROWS}&dataType=JSON` +
                `&base_date=${baseDate}&base_time=${baseTime}&nx=${nx}&ny=${ny}`
            );
            return res;
        } catch (error) {
            console.error(error);
        }
    },
};