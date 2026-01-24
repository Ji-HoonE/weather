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
    return useSuspenseQueries({
        queries: favorite.map((f) => ({
            queryKey: weatherKeys.byCoords(f.coords).queryKey,
            queryFn: () => WeatherApi.getCurrentWeather(f.coords),
            staleTime: WEATHER_STALE_TIME,
            gcTime: GC_TIME,
            select: (res: WeatherApiResponse) => {
                const now = new Date();
                const items = res.response.body?.items.item ?? [];
                /**  오늘 날짜 및 현재 시간 포맷팅 */
                const today = `${now.getFullYear()}${WeatherUtil.pad2(now.getMonth() + 1)}${WeatherUtil.pad2(now.getDate())}`;
                /** 현재 시간 (0-23) */
                const currentHour = now.getHours();
                /** 현재 예보 시간을 HHMM 형식으로 변환*/
                const currentFcstTime = `${WeatherUtil.pad2(currentHour)}00`;
                /** 현재 시간의 기온 값 조회 */
                const currentTemp = WeatherUtil.findNumber(items, "TMP", today, currentFcstTime);
                /** 오늘의 최저 기온 값 배열 조회 */
                const tempMinValues = WeatherUtil.getTodayTempValues(items, "TMN", today);
                /** 오늘의 최고 기온 값 배열 조회 */
                const tempMaxValues = WeatherUtil.getTodayTempValues(items, "TMX", today);
                /** 최저 기온 */
                const tempMin = tempMinValues.length ? Math.min(...tempMinValues) : currentTemp;
                /** 최고 기온 */
                const tempMax = tempMaxValues.length ? Math.max(...tempMaxValues) : currentTemp;
                /** 현재 시간의 하늘 상태 아이템 찾기 */
                const currentSkyItem = items.find(
                    (x) => x.category === "SKY" && x.fcstDate === today && x.fcstTime === currentFcstTime
                );
                /** 하늘 상태 코드를 설명으로 변환 */
                const currentSky = WeatherUtil.getSkyDescription(currentSkyItem?.fcstValue);
                return {
                    currentTemp,
                    currentSky,
                    tempMax,
                    tempMin,
                    id: f.id,
                };
            },
        })),
    });
};