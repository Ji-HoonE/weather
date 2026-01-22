import { useQueryErrorResetBoundary } from "@tanstack/react-query";
import { useEffect } from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";
import { ZodError } from "zod";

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
    if (error instanceof ZodError) {
        return (
            <main className="flex min-h-screen items-center justify-center">
                <p className="text-body text-secondary">
                    서버에서 잘못된 날씨 정보가 내려오고 있습니다. 잠시후 다시시도해주세요.
                </p>
            </main>
        );
    }
    if (error instanceof Error) {
        return (
            <main
                role="alert"
                className="flex min-h-screen items-center justify-center bg-page"
            >
                <section className="w-full max-w-md card-lg p-6">
                    <h1 className="text-heading">
                        문제가 발생했습니다
                    </h1>
                    <div className="mt-4 rounded bg-hover px-3 py-2">
                        <p className="text-label">
                            {error.message}
                        </p>
                    </div>
                </section>
            </main>
        );
    }
    return (
        <div className="flex h-screen items-center justify-center">
            알 수 없는 에러가 발생했습니다.
        </div>
    );
};