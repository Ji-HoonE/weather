import { DistrictUtil } from "@/shared/utils/district.util";
import { createQueryKeys } from "@lukemorales/query-key-factory";
import type { ICoordinate } from "@shared/type/type";


/** 
 * @description 날씨 API 쿼리 키 생성
 */


export const weatherKeys = createQueryKeys('weather', {
    byCoords: (coords: ICoordinate, baseDate: string) => {
        const { nx, ny } = DistrictUtil.convertToGrid(coords.lat, coords.lon);
        return {
            queryKey: [
                nx ?? '',
                ny ?? '',
                baseDate,
            ],
        };
    },
});