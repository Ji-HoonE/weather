import { createBrowserRouter } from "react-router";
import Home from "@pages/Home";
import { ErrorBoundary } from "@shared/ui/ErrorBoundary";
import WeatherSummaryDetailCard from "@/feature/weatherSummary/ui/WeatherSummaryDetailCard";

export const router = createBrowserRouter([
    {
        path: "/", element: <Home />,
        errorElement: <ErrorBoundary />
    },
    {
        path: "/detail",
        element: <WeatherSummaryDetailCard />,
        errorElement: <ErrorBoundary />
    },
])
