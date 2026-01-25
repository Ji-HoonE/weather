import { useSuspenseQuery } from "@tanstack/react-query";
import { WeatherApi } from "@shared/api/weatherApi";
import { weatherKeys } from "@entities/weather/weather.queryKeys";
import { WeatherUtil } from "@shared/utils/weather.util";
import type { ICoordinate } from "@shared/type/type";
import { GC_TIME, WEATHER_STALE_TIME } from "@/shared/constants/constants";
import type { WeatherApiResponse } from "@feature/weatherSummary/model/weather.type";

/**
 * @description 현재 위치 날씨 정보 조회
 * @param coordinate 위치 좌표 lat, lon
 */

export const useGetCurrentWeatherInfo = (coordinate: ICoordinate) => {
    const baseDate = WeatherUtil.getBaseDate();
    return useSuspenseQuery({
        queryKey: weatherKeys.byCoords(coordinate, baseDate).queryKey,
        queryFn: () => WeatherApi.getCurrentWeather(coordinate),
        staleTime: WEATHER_STALE_TIME,
        gcTime: GC_TIME,
        select: (res: WeatherApiResponse) => {
            const now = new Date();
            const items = res.response.body?.items.item ?? [];
            const today = WeatherUtil.formatTodayDate(now);
            const currentFcstTime = WeatherUtil.formatCurrentFcstTime(now);
            const currentTemp = WeatherUtil.findNumber(items, "TMP", today, currentFcstTime);
            const { tempMin, tempMax } = WeatherUtil.getTodayTempRange(items, today, currentTemp);
            const currentSky = WeatherUtil.getCurrentSky(items, today, currentFcstTime);
            const hourly = WeatherUtil.createHourlyData(items, today, currentFcstTime);
            return {
                currentTemp,
                currentSky,
                tempMax,
                tempMin,
                hourly,
            };
        },
    });
};
