import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";
import { ZodError } from "zod";
import { WEATHER_API_ERROR_MESSAGE } from "@shared/constants/constants";
import { HiExclamationCircle } from "react-icons/hi";

/**
 * @description 라우트 에러 바운더리
 */
export const ErrorBoundary = () => {
    const error = useRouteError();
    const { reset } = useQueryErrorResetBoundary();
    useEffect(() => {
        reset();
    }, [reset]);
    if (isRouteErrorResponse(error)) {
        return (
            <div className="flex h-screen items-center justify-center">
                {error.status} {error.statusText}
            </div>
        );
    }
    /** 기상청 API 에러 처리 (resultCode가 있는 경우) */
    if (error instanceof Error && (error as unknown as { resultCode: string }).resultCode) {
        const resultCode = (error as unknown as { resultCode: string }).resultCode;
        const errorMessage = WEATHER_API_ERROR_MESSAGE[resultCode] || error.message || "날씨 정보를 불러오는 중 오류가 발생했습니다.";
        return (
            <main className="flex min-h-screen items-center justify-center bg-page px-4">
                <article className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                        <HiExclamationCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                        <div className="flex-1">
                            <p className="text-body text-secondary">
                                {errorMessage}
                            </p>
                        </div>
                    </div>
                </article>
            </main>
        );
    }
    /** 단기예보 공공 API 에서 정의한 응답값과 다른 오류일 경우 */
    if (error instanceof ZodError) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-page px-4">
                <article className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                    <div className="flex items-center gap-3">
                        <HiExclamationCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                        <div className="flex-1">
                            <p className="text-body text-secondary">
                                잘못된 정보 오류입니다. 잠시후 다시 시도해주세요.
                            </p>
                        </div>
                    </div>
                </article>
            </main>
        );
    }
    return (
        <main className="flex min-h-screen items-center justify-center bg-page px-4">
            <article className="w-full max-w-md rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
                <div className="flex items-center gap-3">
                    <HiExclamationCircle className="w-6 h-6 text-red-500 flex-shrink-0" />
                    <div className="flex-1">
                        <p className="text-body text-secondary">
                            오류가 발생했습니다. 잠시후 다시 시도해주세요.
                        </p>
                    </div>
                </div>
            </article>
        </main>
    );
};