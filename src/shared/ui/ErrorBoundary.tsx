import { isRouteErrorResponse, useRouteError } from "react-router";

/**
 * @description 라우트 에러 바운더리
 */
export const ErrorBoundary = () => {
    const error = useRouteError();
    if (isRouteErrorResponse(error)) {
        return (
            <div className="flex h-screen items-center justify-center">
                {error.status} {error.statusText}
            </div>
        );
    }
    if (error instanceof Error) {
        return (
            <main
                role="alert"
                className="flex min-h-screen items-center justify-center bg-zinc-50"
            >
                <section className="w-full max-w-md rounded-lg bg-white p-6 shadow-sm">
                    <h1 className="text-lg font-semibold text-zinc-900">
                        문제가 발생했습니다
                    </h1>
                    <div className="mt-4 rounded bg-zinc-100 px-3 py-2">
                        <p className="text-xs text-zinc-500">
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