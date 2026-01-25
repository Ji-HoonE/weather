import { ApiHelper } from "./api.base";
import { WeatherUtil } from "@shared/utils/weather.util";
import type { ICoordinate } from "@shared/type/type";
import { WEATHER_API_BASE_TIME, WEATHER_API_NUMOFROWS, WEATHER_API_RESULT_CODE } from "@shared/constants/constants";
import { WeatherApiResponseSchema, type WeatherApiResponse } from "@feature/weatherSummary/model/weather.type";
import { DistrictUtil } from "@shared/utils/district.util";
export const WeatherApi = {
    /**
     * @param coordinate 격자 좌표 정보 (nx, ny)
     * @returns 현재 위치 날씨 정보 (초단기예보)
     */
    getCurrentWeather: async (
        coordinate: ICoordinate
    ): Promise<WeatherApiResponse> => {

        const baseDate = WeatherUtil.getBaseDate();

        const { nx, ny } = DistrictUtil.convertToGrid(
            coordinate.lat,
            coordinate.lon
        );
        const res = await ApiHelper.get<WeatherApiResponse>(
            `/getVilageFcst?serviceKey=${encodeURIComponent(import.meta.env.VITE_API_KEY)}` +
            `&pageNo=1&numOfRows=${WEATHER_API_NUMOFROWS}&dataType=JSON` +
            `&base_date=${baseDate}&base_time=${WEATHER_API_BASE_TIME}&nx=${nx}&ny=${ny}`
        );

        /** 기상청 API 응답 데이터 런타임 검증 */
        const parsedRes = WeatherApiResponseSchema.parse(res);

        /** 기상청 API 응답 코드에 정의 된 에러 타입 처리 */
        if (parsedRes.response.header.resultCode !== WEATHER_API_RESULT_CODE.NORMAL_SERVICE) {
            const error = new Error(parsedRes.response.header.resultMsg);
            (error as unknown as { resultCode: string }).resultCode = parsedRes.response.header.resultCode;
            throw error;
        }
        return parsedRes
    },
};