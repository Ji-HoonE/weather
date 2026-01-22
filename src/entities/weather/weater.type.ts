// weater.type.ts
import { z } from "zod";

// 기상청 초단기예보 API 응답 스키마
export const UltraSrtFcstItemSchema = z.object({
    baseDate: z.string(),
    baseTime: z.string(),
    category: z.string(),
    fcstDate: z.string(),
    fcstTime: z.string(),
    fcstValue: z.string(),
    nx: z.number(),
    ny: z.number(),
});

export const UltraSrtFcstResponseSchema = z.object({
    response: z.object({
        body: z.object({
            items: z.object({
                item: z.array(UltraSrtFcstItemSchema),
            }),
        }),
    }),
});

// 파싱된 현재 날씨 타입
export type CurrentWeatherViewModel = {
    currentTemp: number | null;      // 현재 온도
    tempMax: number | null;         // 최고 온도
    tempMin: number | null;         // 최저 온도
    hourly: Array<{          // 시간별 날씨
        time: string;          // HH:mm
        temp: number;
        description: string;
    }>;
    description?: string;
};

export type UltraSrtFcstItem = z.infer<typeof UltraSrtFcstItemSchema>;
export type UltraSrtFcstResponse = z.infer<typeof UltraSrtFcstResponseSchema>;