import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { createBrowserRouter, RouterProvider } from "react-router";

type ProvidersProps = {
    router: ReturnType<typeof createBrowserRouter>
    client: QueryClient
}

export const Providers = ({ router, client }: ProvidersProps) => {
    return (
        <QueryClientProvider client={client}>
            <RouterProvider router={router} />
            {import.meta.env.DEV && <ReactQueryDevtools />}
        </QueryClientProvider>
    )
}