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
        header: z.object({
            resultCode: z.string(),
            resultMsg: z.string(),
        }),
        body: z
            .object({
                items: z.object({
                    item: z.array(WeatherItemSchema),
                }),
            })
            .optional(),
    }),
});

export type WeatherItem = z.infer<typeof WeatherItemSchema>;
export type WeatherApiResponse = z.infer<typeof WeatherApiResponseSchema>;