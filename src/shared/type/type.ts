/** 공통 좌표 타입 */
export interface ICoordinate {
    lat: number | null;
    lon: number | null;
}


/** 지역 정보 타입 */
export interface IDistrict {
    fullName: string;
    parts: string[];
    level: number;
}

/**
 * @description 격자 좌표 타입
 */

export interface IGridDistrictData {
    "구분": string;
    "행정구역코드": string;
    "1단계": string;
    "2단계": string;
    "3단계": string;
    "격자 X": string;
    "격자 Y": string;
    "경도(시)": string;
    "경도(분)": string;
    "경도(초)": string;
    "위도(시)": string;
    "위도(분)": string;
    "위도(초)": string;
    "경도(초/100)": string;
    "위도(초/100)": string;
    "위치업데이트": string;
    "": string;
}

/**
 * @description 지역 정보 타입
 */
export interface IDistrictInfo {
    level1: string;
    level2: string | null;
    level3: string | null;
}


/**
 * @description 즐겨찾기 항목 타입
 */
export interface IFavorite {
    id: string;
    name: string;
    coords: {
        lat: number;
        lon: number;
    };
}