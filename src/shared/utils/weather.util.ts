import type { WeatherItem } from "@/feature/weatherSummary/model/weather.type";
import { SKY_DESCRIPTION, VILAGE_BASE_HOURS } from "@shared/constants/constants";

/**
 * @description 날씨 유틸리티 클래스
 */
export class WeatherUtil {
    /**
      * @description 날짜를 YYYYMMDD 형식 문자열로 변환
      * @param d 변환할 Date 객체
      * @returns YYYYMMDD 형식 문자열
    */
    private static ymd(d: Date) {
        return `${d.getFullYear()}${this.pad2(d.getMonth() + 1)}${this.pad2(d.getDate())}`;
    }
    /**
     * @description 숫자를 2자리 문자열로 변환 (앞에 0 패딩)
     * @param n 변환할 숫자
     * @returns 2자리 문자열 (예: 5 -> "05", 12 -> "12")
     */
    static pad2(n: number) {
        return String(n).padStart(2, "0");
    }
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
     * @description 현재 시간 기준으로 기상청 API에 사용할 기준 날짜/시간 계산
     * @description 기상청 초단기예보는 특정 시간(2, 5, 8, 11, 14, 17, 20, 23시)에 발표되며,
     * @description 각 발표 시간으로부터 10분 후부터 사용 가능
     * @param now 기준 시간 (기본값: 현재 시간)
     * @returns 기준 날짜/시간 정보 { baseDate, baseTime, today, currentFcstTime }
     */
    static getBaseDateTimeForCurrentHour(now = new Date()) {
        const currentHour = now.getHours();
        let baseHour: number;
        const baseDate = new Date(now);

        const candidates = VILAGE_BASE_HOURS.filter((h) => h < currentHour);
        if (candidates.length > 0) {
            baseHour = candidates[candidates.length - 1];
        } else {
            baseHour = 23;
            baseDate.setDate(baseDate.getDate() - 1);
        }

        const availableAt = new Date(baseDate);
        availableAt.setHours(baseHour, 10, 0, 0);

        if (now < availableAt) {
            const idx = VILAGE_BASE_HOURS.indexOf(baseHour as (typeof VILAGE_BASE_HOURS)[number]);
            if (idx > 0) {
                baseHour = VILAGE_BASE_HOURS[idx - 1];
            } else {
                baseHour = 23;
                baseDate.setDate(baseDate.getDate() - 1);
            }
        }
        return {
            baseDate: this.ymd(baseDate),
            baseTime: `${this.pad2(baseHour)}00`,
            today: this.ymd(now),
            currentFcstTime: `${this.pad2(currentHour)}00`,
        };
    }
    /**
     * @description 특정 카테고리의 숫자 값 조회
     * @param items 날씨 아이템 배열
     * @param category 카테고리 (예: "TMP", "SKY")
     * @param today 오늘 날짜 (YYYYMMDD 형식)
     * @param fcstTime 예보 시간 (HHMM 형식, 선택)
     * @returns 숫자 값 또는 null
     */
    static findNumber(items: WeatherItem[], category: string, today: string, fcstTime?: string): number | null {
        const found = items.find(
            (x) => x.category === category && x.fcstDate === today && (!fcstTime || x.fcstTime === fcstTime)
        );
        const value = Number(found?.fcstValue);
        return Number.isFinite(value) ? value : null;
    }
    /**
     * @description 하늘 상태 코드를 설명으로 변환
     * @param skyValue 하늘 상태 코드
     * @returns 하늘 상태 설명
     */
    static getSkyDescription(skyValue: string | undefined): string {
        return skyValue ? SKY_DESCRIPTION[skyValue] ?? "알 수 없음" : "알 수 없음";
    }
    /**
     * @description 오늘의 최저/최고 기온 값 배열 조회
     * @param items 날씨 아이템 배열
     * @param category 카테고리 ("TMN" 또는 "TMX")
     * @param today 오늘 날짜 (YYYYMMDD 형식)
     * @returns 유효한 온도 값 배열
     */
    static getTodayTempValues(items: WeatherItem[], category: "TMN" | "TMX", today: string): number[] {
        return items
            .filter((x) => x.category === category && x.fcstDate === today)
            .map((x) => Number(x.fcstValue))
            .filter(Number.isFinite);
    }
    /**
      * @description 온도에 따른 색상 클래스 반환
      * @param temp 온도 값
      * @returns Tailwind CSS 색상 클래스
     */
    static getTemperatureColor(temp: number | null): string {
        if (temp === null || temp === undefined) return "text-primary";
        if (temp <= 0) {
            return "text-temp-cold";
        } else if (temp <= 10) {
            return "text-temp-cool";
        } else if (temp <= 20) {
            return "text-temp-mild";
        } else if (temp <= 25) {
            return "text-temp-warm";
        } else if (temp <= 30) {
            return "text-temp-hot";
        } else {
            return "text-temp-very-hot";
        }
    }
}