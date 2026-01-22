import { createQueryKeys } from "@lukemorales/query-key-factory";
import type { ICoordinate } from "@shared/type/type";


/** 
 * @description 날씨 API 쿼리 키 생성
 */
export const weatherKeys = createQueryKeys('weather', {
    currentWeatherInfo: (coordinate: ICoordinate) => ['currentWeatherInfo', coordinate.lat ?? '', coordinate.lon ?? ''],
    forecastInfo: (coordinate: ICoordinate) => ['forecastInfo', coordinate.lat ?? '', coordinate.lon ?? ''],
});
