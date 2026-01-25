
/** 기상청 초단기예보 API 최대 행 수 */
export const WEATHER_API_NUMOFROWS = 302;

/** TMN / TMP 최저 최고 기온을 조회하기 위한 기준 시간 */
export const WEATHER_API_BASE_TIME = "0200";

/** 기상청 초단기예보 API 하늘 상태 코드 */
export const SKY_CODE = {
    CLEAR: "1",
    PARTLY_CLOUDY: "2",
    CLOUDY: "3",
    OVERCAST: "4",
} as const;

/** 하늘 상태 코드별 설명 매핑 */
export const SKY_DESCRIPTION: Record<string, string> = {
    [SKY_CODE.CLEAR]: "맑음",
    [SKY_CODE.PARTLY_CLOUDY]: "구름 조금",
    [SKY_CODE.CLOUDY]: "구름 많음",
    [SKY_CODE.OVERCAST]: "흐림",
} as const;

/** 기상청 초단기예보 API 기준 시간 */
export const BASE_HOURS = [2, 5, 8, 11, 14, 17, 20, 23] as const;

/** 날씨 데이터 캐시 유지 시간 */
export const WEATHER_STALE_TIME = 24 * 60 * 60 * 1000;

/** 날씨 데이터 캐시 삭제 시간 */
export const GC_TIME = 48 * 60 * 60 * 1000;


/** 기상청 API 응답 코드 */
export const WEATHER_API_RESULT_CODE = {
    NORMAL_SERVICE: "00",
    APPLICATION_ERROR: "01",
    DB_ERROR: "02",
    NODATA_ERROR: "03",
    HTTP_ERROR: "04",
    SERVICETIME_OUT: "05",
    INVALID_REQUEST_PARAMETER_ERROR: "10",
    NO_MANDATORY_REQUEST_PARAMETERS_ERROR: "11",
    NO_OPENAPI_SERVICE_ERROR: "12",
    SERVICE_ACCESS_DENIED_ERROR: "20",
    TEMPORARILY_DISABLE_THE_SERVICEKEY_ERROR: "21",
    LIMITED_NUMBER_OF_SERVICE_REQUESTS_EXCEEDS_ERROR: "22",
    SERVICE_KEY_IS_NOT_REGISTERED_ERROR: "30",
    DEADLINE_HAS_EXPIRED_ERROR: "31",
    UNREGISTERED_IP_ERROR: "32",
    UNSIGNED_CALL_ERROR: "33",
    UNKNOWN_ERROR: "99",
} as const;


/** 기상청 API 응답 코드별 한글 메시지 */
export const WEATHER_API_ERROR_MESSAGE: Record<string, string> = {
    [WEATHER_API_RESULT_CODE.APPLICATION_ERROR]: "어플리케이션 오류가 발생했습니다.",
    [WEATHER_API_RESULT_CODE.DB_ERROR]: "데이터베이스 오류가 발생했습니다.",
    [WEATHER_API_RESULT_CODE.NODATA_ERROR]: "데이터가 없습니다.",
    [WEATHER_API_RESULT_CODE.HTTP_ERROR]: "HTTP 오류가 발생했습니다.",
    [WEATHER_API_RESULT_CODE.SERVICETIME_OUT]: "서비스 연결에 실패했습니다.",
    [WEATHER_API_RESULT_CODE.INVALID_REQUEST_PARAMETER_ERROR]: "잘못된 요청 파라미터입니다.",
    [WEATHER_API_RESULT_CODE.NO_MANDATORY_REQUEST_PARAMETERS_ERROR]: "필수 요청 파라미터가 없습니다.",
    [WEATHER_API_RESULT_CODE.NO_OPENAPI_SERVICE_ERROR]: "해당 오픈API 서비스가 없거나 폐기되었습니다.",
    [WEATHER_API_RESULT_CODE.SERVICE_ACCESS_DENIED_ERROR]: "서비스 접근이 거부되었습니다.",
    [WEATHER_API_RESULT_CODE.TEMPORARILY_DISABLE_THE_SERVICEKEY_ERROR]: "일시적으로 사용할 수 없는 서비스 키입니다.",
    [WEATHER_API_RESULT_CODE.LIMITED_NUMBER_OF_SERVICE_REQUESTS_EXCEEDS_ERROR]: "서비스 요청 제한 횟수를 초과했습니다.",
    [WEATHER_API_RESULT_CODE.SERVICE_KEY_IS_NOT_REGISTERED_ERROR]: "등록되지 않은 서비스 키입니다.",
    [WEATHER_API_RESULT_CODE.DEADLINE_HAS_EXPIRED_ERROR]: "기한이 만료된 서비스 키입니다.",
    [WEATHER_API_RESULT_CODE.UNREGISTERED_IP_ERROR]: "등록되지 않은 IP입니다.",
    [WEATHER_API_RESULT_CODE.UNSIGNED_CALL_ERROR]: "서명되지 않은 호출입니다.",
    [WEATHER_API_RESULT_CODE.UNKNOWN_ERROR]: "알 수 없는 오류가 발생했습니다.",
} as const;
