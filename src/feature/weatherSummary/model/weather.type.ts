import { z } from "zod";


export const WeatherItemSchema = z.object({
    category: z.string(),
    fcstDate: z.string(),
    fcstTime: z.string(),
    fcstValue: z.string(),
});

/**
 * 기상청 초단기예보 API 응답 스키마
 */
export const WeatherApiResponseSchema = z.object({
    response: z.object({
        body: z.object({
            items: z.object({
                item: z.array(WeatherItemSchema),
            }),
        }),
    }),
});

export type WeatherItem = z.infer<typeof WeatherItemSchema>;
export type WeatherApiResponse = z.infer<typeof WeatherApiResponseSchema>;