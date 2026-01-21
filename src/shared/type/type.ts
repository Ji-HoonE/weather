/** 공통 좌표 타입 */
export interface ICoordinate {
    lat: number;
    lon: number;
}


/** 지역 정보 타입 */
export interface IDistrict {
    fullName: string;
    parts: string[];
    level: number;
}
