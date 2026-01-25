import koreaDistricts from "@shared/data/korea_districts.json";
import gridData from "@shared/data/weather_forcast_area.json";
import type { IDistrict, IDistrictInfo, IGridDistrictData } from "@shared/type/type";

/**
 * 지역 검색 유틸리티
 */
export class DistrictUtil {

    /**
    * @description 위경도 좌표를 기상청 격자 좌표(nx, ny)로 변환
    * @param lat 위도
    * @param lon 경도
    * @returns 격자 좌표 { nx, ny } 또는 { nx: null, ny: null }
    */
    static convertToGrid(lat: number | null, lon: number | null) {
        if (lat === null || lon === null) {
            return { nx: null, ny: null };
        }
        const RE = 6371.00877;
        const GRID = 5.0;
        const SLAT1 = 30.0;
        const SLAT2 = 60.0;
        const OLON = 126.0;
        const OLAT = 38.0;
        const XO = 43;
        const YO = 136;
        const DEGRAD = Math.PI / 180.0;
        const re = RE / GRID;
        const slat1 = SLAT1 * DEGRAD;
        const slat2 = SLAT2 * DEGRAD;
        const olon = OLON * DEGRAD;
        const olat = OLAT * DEGRAD;
        let sn = Math.tan(Math.PI * 0.25 + slat2 * 0.5) / Math.tan(Math.PI * 0.25 + slat1 * 0.5);
        sn = Math.log(Math.cos(slat1) / Math.cos(slat2)) / Math.log(sn);
        let sf = Math.tan(Math.PI * 0.25 + slat1 * 0.5);
        sf = (Math.pow(sf, sn) * Math.cos(slat1)) / sn;
        let ro = Math.tan(Math.PI * 0.25 + olat * 0.5);
        ro = (re * sf) / Math.pow(ro, sn);
        let ra = Math.tan(Math.PI * 0.25 + (lat * DEGRAD) * 0.5);
        ra = (re * sf) / Math.pow(ra, sn);
        let theta = lon * DEGRAD - olon;
        if (theta > Math.PI) theta -= 2.0 * Math.PI;
        if (theta < -Math.PI) theta += 2.0 * Math.PI;
        theta *= sn;
        const x = Math.floor(ra * Math.sin(theta) + XO + 0.5);
        const y = Math.floor(ro - ra * Math.cos(theta) + YO + 0.5);
        return { nx: x, ny: y };
    }
    /**
     * 검색어로 지역 목록 검색
     * @param query 검색어
     * @param limit 최대 결과 수
     * @returns 검색된 지역 목록
     */
    static searchDistricts(query: string, limit = 10): IDistrict[] {
        if (!query.trim()) return [];

        const searchTerm = query.trim().toLowerCase();
        const districts = koreaDistricts as string[];

        const matches = districts
            .map((district) => {
                const parts = district.split("-");
                return {
                    fullName: district,
                    parts,
                    level: parts.length,
                }
            })
            .filter((district) => {
                const lowerDistrict = district.fullName.toLowerCase();
                if (lowerDistrict.includes(searchTerm)) return true;

                const districtWithSpaces = district.fullName.replace(/-/g, " ").toLowerCase();
                if (districtWithSpaces.includes(searchTerm)) return true;

                const searchParts = searchTerm.split(/\s+/).filter(p => p.length > 0);
                if (searchParts.length > 0) {
                    const districtPartsLower = district.parts.map(p => p.toLowerCase());
                    return searchParts.every(searchPart =>
                        districtPartsLower.some(part => part.includes(searchPart))
                    );
                }
                return false;
            })
            .slice(0, limit);

        return matches;
    }

    /**
     * 지역명을 표시용 문자열로 변환
     * @param district 지역 정보
     * @returns 표시용 문자열
     */
    static formatDistrictName(district: IDistrict): string {
        return district.fullName.replace(/-/g, " ");
    }
    /**
     * 행정구역의 단계 수 계산 (3단계가 있으면 3, 2단계만 있으면 2, 1단계만 있으면 1)
     */
    private static getDistrictLevel(item: IGridDistrictData): number {
        if (item["3단계"] && item["3단계"].trim() !== "") return 3;
        if (item["2단계"] && item["2단계"].trim() !== "") return 2;
        return 1;
    }

    /**
     * 행정구역 정보를 표시용 문자열로 변환
     * @param district 행정구역 정보
     * @returns 표시용 문자열 (예: "서울특별시 종로구 청운효자동" 또는 "서울특별시 종로구")
     */
    static formatDistrictInfo(district: IDistrictInfo): string {
        const parts: string[] = [district.level1];
        if (district.level2) parts.push(district.level2);
        if (district.level3) parts.push(district.level3);
        return parts.join(" ");
    }

    /**
     * 행정구역 정보를 위치명으로 변환 (null 체크 포함)
     * @param district 행정구역 정보 또는 null
     * @param defaultText 위치 정보가 없을 때 표시할 기본 텍스트 (기본값: "위치 정보 없음")
     * @returns 표시용 문자열 (예: "서울특별시 종로구 청운효자동" 또는 기본 텍스트)
     */
    static getLocationName(district: IDistrictInfo | null, defaultText = "위치 정보 없음"): string {
        if (!district) return defaultText;
        return this.formatDistrictInfo(district);
    }

    /**
     * 하버사인 공식을 사용하여 두 지점 간의 거리 계산 (킬로미터)
     * @param lat1 첫 번째 지점의 위도
     * @param lon1 첫 번째 지점의 경도
     * @param lat2 두 번째 지점의 위도
     * @param lon2 두 번째 지점의 경도
     * @returns 거리 (킬로미터)
     */
    private static haversineDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
        const R = 6371; // 지구 반지름 (킬로미터)
        const dLat = this.toRadians(lat2 - lat1);
        const dLon = this.toRadians(lon2 - lon1);
        const a =
            Math.sin(dLat / 2) * Math.sin(dLat / 2) +
            Math.cos(this.toRadians(lat1)) *
            Math.cos(this.toRadians(lat2)) *
            Math.sin(dLon / 2) *
            Math.sin(dLon / 2);
        const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
        return R * c;
    }

    /**
     * 각도를 라디안으로 변환
     */
    private static toRadians(degrees: number): number {
        return degrees * (Math.PI / 180);
    }

    /**
     * 위도/경도 좌표로 가장 가까운 행정구역 찾기
     * 하버사인 공식을 사용하여 거리를 계산하고 가장 가까운 행정구역을 반환
     * @param lat 위도
     * @param lon 경도
     * @returns 행정구역 정보 또는 null
     */
    static getDistrictByLatLon(lat: number | null, lon: number | null): IDistrictInfo | null {
        if (lat === null || lon === null) {
            return null;
        }
        const data = gridData as IGridDistrictData[];

        let closest: IGridDistrictData | null = null;
        let minDistance = Infinity;

        for (const item of data) {
            const itemLon = parseFloat(item["경도(초/100)"]);
            const itemLat = parseFloat(item["위도(초/100)"]);

            if (isNaN(itemLon) || isNaN(itemLat)) {
                continue;
            }
            const distance = this.haversineDistance(lat, lon, itemLat, itemLon);
            if (distance < minDistance || (distance === minDistance && closest && this.getDistrictLevel(item) > this.getDistrictLevel(closest))) {
                minDistance = distance;
                closest = item;
            }
        }
        if (!closest) {
            return null;
        }
        return {
            level1: closest["1단계"] || "",
            level2: closest["2단계"] || null,
            level3: closest["3단계"] || null,
        };
    }
    /**
   * 지역 정보(IDistrict)로 위도/경도 찾기
   * @param district 지역 정보
   * @returns 위도/경도 또는 null
   */
    static getCoordinateByDistrict(district: IDistrict): { lat: number; lon: number } | null {
        const data = gridData as IGridDistrictData[];
        const parts = district.parts;

        let matches: IGridDistrictData[] = [];

        if (parts.length === 3 && parts[2]) {
            matches = data.filter(
                (item) =>
                    item["1단계"] === parts[0] &&
                    item["2단계"] === parts[1] &&
                    item["3단계"] === parts[2]
            );
        } else if (parts.length === 2 && parts[1]) {
            matches = data.filter(
                (item) =>
                    item["1단계"] === parts[0] &&
                    item["2단계"] === parts[1] &&
                    (!item["3단계"] || item["3단계"].trim() === "")
            );
        } else if (parts.length === 1) {
            matches = data.filter(
                (item) =>
                    item["1단계"] === parts[0] &&
                    (!item["2단계"] || item["2단계"].trim() === "") &&
                    (!item["3단계"] || item["3단계"].trim() === "")
            );
        }

        if (matches.length === 0) {
            return null;
        }

        const match = matches[0];
        const lat = parseFloat(match["위도(초/100)"]);
        const lon = parseFloat(match["경도(초/100)"]);

        if (isNaN(lat) || isNaN(lon)) {
            return null;
        }

        return {
            lat: Number(lat.toFixed(5)),
            lon: Number(lon.toFixed(5)),
        };
    }
    /**
   * 위도/경도 좌표로 가장 가까운 행정구역의 행정구역 코드 찾기
   * @param lat 위도
   * @param lon 경도
   * @returns 행정구역 코드 또는 null
   */
    static getDistrictCodeByLatLon(lat: number | null, lon: number | null): string | null {
        if (lat === null || lon === null) {
            return null;
        }
        const data = gridData as IGridDistrictData[];

        let closest: IGridDistrictData | null = null;
        let minDistance = Infinity;

        for (const item of data) {
            const itemLon = parseFloat(item["경도(초/100)"]);
            const itemLat = parseFloat(item["위도(초/100)"]);

            if (isNaN(itemLon) || isNaN(itemLat)) {
                continue;
            }
            const distance = this.haversineDistance(lat, lon, itemLat, itemLon);
            if (distance < minDistance || (distance === minDistance && closest && this.getDistrictLevel(item) > this.getDistrictLevel(closest))) {
                minDistance = distance;
                closest = item;
            }
        }
        if (!closest) {
            return null;
        }
        return closest["행정구역코드"] || null;
    }

    /**
     * 지역 정보(IDistrict)로 행정구역 코드 찾기
     * @param district 지역 정보
     * @returns 행정구역 코드 또는 null
     */
    static getDistrictCodeByDistrict(district: IDistrict): string | null {
        const data = gridData as IGridDistrictData[];
        const parts = district.parts;

        let matches: IGridDistrictData[] = [];

        if (parts.length === 3 && parts[2]) {
            matches = data.filter(
                (item) =>
                    item["1단계"] === parts[0] &&
                    item["2단계"] === parts[1] &&
                    item["3단계"] === parts[2]
            );
        } else if (parts.length === 2 && parts[1]) {
            matches = data.filter(
                (item) =>
                    item["1단계"] === parts[0] &&
                    item["2단계"] === parts[1] &&
                    (!item["3단계"] || item["3단계"].trim() === "")
            );
        } else if (parts.length === 1) {
            matches = data.filter(
                (item) =>
                    item["1단계"] === parts[0] &&
                    (!item["2단계"] || item["2단계"].trim() === "") &&
                    (!item["3단계"] || item["3단계"].trim() === "")
            );
        }

        if (matches.length === 0) {
            return null;
        }

        const match = matches[0];
        return match["행정구역코드"] || null;
    }
}
