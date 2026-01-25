import type { WeatherItem } from "@/feature/weatherSummary/model/weather.type";
import { SKY_DESCRIPTION } from "@shared/constants/constants";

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
     * @description 기상청 API 조회를 위한 기준 날짜 계산
     * @description 새벽 2시 이전(0시~1시)에는 전날 날짜를 기준으로 사용
     * @description 기상청 단기예보는 02시에 발표되므로, 2시 이전에는 전날 데이터를 조회해야 함
     * @param now 기준 시간 (기본값: 현재 시간)
     * @returns YYYYMMDD 형식의 기준 날짜 문자열
     */
    static getBaseDate(now = new Date()) {
        const hour = now.getHours();
        const minute = now.getMinutes();
        if (hour < 2 || (hour === 2 && minute < 10)) {
            const yesterday = new Date(now);
            yesterday.setDate(yesterday.getDate() - 1);
            return this.ymd(yesterday);
        }
        return this.ymd(now);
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

    /**
     * @description 오늘 날짜를 YYYYMMDD 형식으로 포맷팅
     * @param now Date 객체 (기본값: 현재 시간)
     * @returns YYYYMMDD 형식 문자열
     */
    static formatTodayDate(now = new Date()) {
        return this.ymd(now);
    }

    /**
     * @description 현재 예보 시간을 HHMM 형식으로 포맷팅
     * @param now Date 객체 (기본값: 현재 시간)
     * @returns HHMM 형식 문자열
     */
    static formatCurrentFcstTime(now = new Date()) {
        return `${this.pad2(now.getHours())}00`;
    }

    /**
     * @description 오늘의 최저/최고 온도 계산
     * @param items 날씨 아이템 배열
     * @param today 오늘 날짜 (YYYYMMDD 형식)
     * @param fallbackTemp 기본값으로 사용할 온도
     * @returns { tempMin, tempMax }
     */
    static getTodayTempRange(items: WeatherItem[], today: string, fallbackTemp: number | null) {
        const tempMinValues = this.getTodayTempValues(items, "TMN", today);
        const tempMaxValues = this.getTodayTempValues(items, "TMX", today);
        return {
            tempMin: tempMinValues.length ? Math.min(...tempMinValues) : fallbackTemp,
            tempMax: tempMaxValues.length ? Math.max(...tempMaxValues) : fallbackTemp,
        };
    }

    /**
     * @description 현재 시간의 하늘 상태 조회
     * @param items 날씨 아이템 배열
     * @param today 오늘 날짜 (YYYYMMDD 형식)
     * @param fcstTime 예보 시간 (HHMM 형식)
     * @returns 하늘 상태 설명
     */
    static getCurrentSky(items: WeatherItem[], today: string, fcstTime: string) {
        const skyItem = items.find(
            (x) => x.category === "SKY" && x.fcstDate === today && x.fcstTime === fcstTime
        );
        return this.getSkyDescription(skyItem?.fcstValue);
    }

    /**
    * @description 시간대별 날씨 데이터 생성 (현재 시간 이후만)
    * @param items 날씨 아이템 배열
    * @param today 오늘 날짜 (YYYYMMDD 형식)
    * @param currentFcstTime 현재 예보 시간 (HHMM 형식)
    * @returns 시간대별 날씨 데이터 배열
    */
    static createHourlyData(items: WeatherItem[], today: string, currentFcstTime: string) {
        const currentDate = parseInt(today);
        const currentTime = parseInt(currentFcstTime);

        return items
            .filter((x) => {
                if (x.category !== "TMP") return false;
                const itemDate = parseInt(x.fcstDate);
                const itemTime = parseInt(x.fcstTime);
                if (itemDate > currentDate) return true;
                if (itemDate === currentDate && itemTime >= currentTime) return true;
                return false;
            })
            .sort((a, b) => {
                const dateCompare = a.fcstDate.localeCompare(b.fcstDate);
                return dateCompare !== 0 ? dateCompare : a.fcstTime.localeCompare(b.fcstTime);
            })
            .map((x) => {
                const skyItem = items.find(
                    (item) => item.category === "SKY" && item.fcstDate === x.fcstDate && item.fcstTime === x.fcstTime
                );
                return {
                    date: `${x.fcstDate.slice(4, 6)}/${x.fcstDate.slice(6, 8)}`,
                    time: `${String(x.fcstTime ?? "").slice(0, 2)}:00`,
                    temp: Number(x.fcstValue),
                    description: this.getSkyDescription(skyItem?.fcstValue),
                };
            })
            .filter((x) => Number.isFinite(x.temp));
    }
}