import { createBrowserRouter } from "react-router-dom";
import App from "./App";
import Index from "./pages/Index";
import LiveScoresPage from "./pages/LiveScoresPage";
import RegisterPage from "./pages/RegisterPage";
import GroupPage from "./pages/GroupPage";
import GroupMatchesPage from "./pages/GroupMatchesPage";
import PointsTablePage from "./pages/PointsTablePage";
import MatchesPage from "./pages/MatchesPage";
import NewsPage from "./pages/NewsPage";
import SponsorPage from "./pages/SponsorPage";
import AdminPage from "./pages/AdminPage";
import NotFound from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <App />,
    children: [
      {
        index: true,
        element: <Index />,
      },
      {
        path: "live-scores",
        element: <LiveScoresPage />,
      },
      {
        path: "register",
        element: <RegisterPage />,
      },
      {
        path: "group",
        element: <GroupPage />,
      },
      {
        path: "group/:id",
        element: <GroupMatchesPage />,
      },
      {
        path: "points-table",
        element: <PointsTablePage />,
      },
      {
        path: "matches",
        element: <MatchesPage />,
      },
      {
        path: "news",
        element: <NewsPage />,
      },
      {
        path: "admin",
        element: <AdminPage />,
      },
      {
        path: "sponsors/:sponsorSlug",
        element: <SponsorPage />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
]);
