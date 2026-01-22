/** 기상청 초단기예보 API 기준 시간 */
export const VILAGE_BASE_HOURS = [2, 5, 8, 11, 14, 17, 20, 23] as const;

/** 기상청 초단기예보 API 최대 행 수 */
export const WEATHER_API_NUMOFROWS = 108;


/** 기상청 초단기예보 API 하늘 상태 코드 */
export const SKY_CODE = {
    CLEAR: "1",
    PARTLY_CLOUDY: "2",
    CLOUDY: "3",
    OVERCAST: "4",
} as const;


/** Geolocation 위치 에러 정의 */
export const GEOLOCATION_ERROR_CODE = {
    PERMISSION_DENIED: 1,
    POSITION_UNAVAILABLE: 2,
    TIMEOUT: 3,
}


/** Geolocation 에러 메시지 */
export const GEOLOCATION_ERROR_MESSAGE = {
    1: "위치 권한이 거부되었습니다. 브라우저 설정에서 위치 권한을 허용해주세요.",
    2: "현재 위치 정보를 가져올 수 없습니다.",
    3: "위치 정보를 가져오는 데 시간이 초과되었습니다.",
} as const;


/** 하늘 상태 코드별 설명 매핑 */
export const SKY_DESCRIPTION: Record<string, string> = {
    [SKY_CODE.CLEAR]: "맑음",
    [SKY_CODE.PARTLY_CLOUDY]: "구름 조금",
    [SKY_CODE.CLOUDY]: "구름 많음",
    [SKY_CODE.OVERCAST]: "흐림",
} as const;