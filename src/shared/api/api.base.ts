import axios from 'axios'
import type { AxiosRequestConfig, AxiosResponse } from 'axios'

/**
 * Axios 인스턴스 생성
 */
const apiInstance = axios.create({
    baseURL: import.meta.env.VITE_API_BASE_URL,
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
    },
})

/**
 * API 요청 헬퍼 클래스
 */
export const ApiHelper = {
    /**
     * GET 요청
     */
    get: async <T = unknown>(
        url: string,
        config?: AxiosRequestConfig
    ): Promise<T> => {
        const response: AxiosResponse<T> = await apiInstance.get(url, config)
        return response.data
    },
}
