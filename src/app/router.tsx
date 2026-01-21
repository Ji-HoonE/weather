import { createBrowserRouter } from "react-router";
import Home from "../pages/Home";
import { ErrorBoundary } from "../shared/ui/ErrorBoundary";


export const router = createBrowserRouter([
    {
        path: "/", element: <Home />,
        errorElement: <ErrorBoundary />
    },
])
