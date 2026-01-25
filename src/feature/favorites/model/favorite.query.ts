import { weatherKeys } from "@/entities/weather/weather.queryKeys";
import type { WeatherApiResponse } from "@/feature/weatherSummary/model/weather.type";
import { WeatherApi } from "@/shared/api/weatherApi";
import { GC_TIME, WEATHER_STALE_TIME } from "@/shared/constants/constants";
import type { IFavorite } from "@/shared/type/type";
import { WeatherUtil } from "@/shared/utils/weather.util";
import { useSuspenseQueries } from "@tanstack/react-query";

/**
 * @description 즐겨찾기 날짜 정보 조회
 * @param coordinate 위치 좌표 lat, lon
 */
export const useGetFavoriteWeatherInfo = (favorite: IFavorite[]) => {
    const baseDate = WeatherUtil.getBaseDate();
    return useSuspenseQueries({
        queries: favorite.map((f) => ({
            queryKey: weatherKeys.byCoords(f.coords, baseDate).queryKey,
            queryFn: () => WeatherApi.getCurrentWeather(f.coords),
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
        })),
    });
};