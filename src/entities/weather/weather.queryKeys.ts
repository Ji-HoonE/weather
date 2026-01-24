import { WeatherUtil } from "@/shared/utils/weather.util";
import { createQueryKeys } from "@lukemorales/query-key-factory";
import type { ICoordinate } from "@shared/type/type";


/** 
 * @description 날씨 API 쿼리 키 생성
 */


export const weatherKeys = createQueryKeys('weather', {
    byCoords: (coords: ICoordinate) => {
        const { nx, ny } = WeatherUtil.convertToGrid(coords.lat, coords.lon);
        return {
            queryKey: [
                nx ?? '',
                ny ?? '',
            ],
        };
    },
});