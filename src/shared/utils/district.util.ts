import koreaDistricts from "../data/korea_districts.json";
import gridData from "../data/weather_forcast_area.json";
import type { IDistrict } from "../type/type";

export interface GridDistrictData {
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

export interface DistrictInfo {
    level1: string;
    level2: string | null;
    level3: string | null;
}

/**
 * 지역 검색 유틸리티
 */
export class DistrictUtil {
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
     * 격자 좌표로 행정구역 정보 찾기
     * 같은 격자 좌표를 가진 여러 행정구역이 있을 경우, 가장 상세한 것(3단계까지 있는 것)을 선택
     * @param nx 격자 X 좌표
     * @param ny 격자 Y 좌표
     * @returns 행정구역 정보 또는 null
     */
    static getDistrictByGrid(nx: number, ny: number): DistrictInfo | null {
        const data = gridData as GridDistrictData[];
        const matches = data.filter((item) => {
            const gridX = parseInt(item["격자 X"], 10);
            const gridY = parseInt(item["격자 Y"], 10);
            return gridX === nx && gridY === ny;
        });

        if (matches.length === 0) {
            return null;
        }
        const sorted = matches.sort((a, b) => {
            const aLevel = this.getDistrictLevel(a);
            const bLevel = this.getDistrictLevel(b);
            return bLevel - aLevel;
        });
        const mostDetailed = sorted[0];
        return {
            level1: mostDetailed["1단계"] || "",
            level2: mostDetailed["2단계"] || null,
            level3: mostDetailed["3단계"] || null,
        };
    }

    /**
     * 행정구역의 단계 수 계산 (3단계가 있으면 3, 2단계만 있으면 2, 1단계만 있으면 1)
     */
    private static getDistrictLevel(item: GridDistrictData): number {
        if (item["3단계"] && item["3단계"].trim() !== "") return 3;
        if (item["2단계"] && item["2단계"].trim() !== "") return 2;
        return 1;
    }

    /**
     * 행정구역 정보를 표시용 문자열로 변환
     * @param district 행정구역 정보
     * @returns 표시용 문자열 (예: "서울특별시 종로구 청운효자동" 또는 "서울특별시 종로구")
     */
    static formatDistrictInfo(district: DistrictInfo): string {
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
    static getLocationName(district: DistrictInfo | null, defaultText = "위치 정보 없음"): string {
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
    static getDistrictByLatLon(lat: number, lon: number): DistrictInfo | null {
        const data = gridData as GridDistrictData[];

        let closest: GridDistrictData | null = null;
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
}
