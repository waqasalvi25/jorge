import "./App.css";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { SiteLayout } from "./components/site/SiteLayout";
import { getBasename } from "./utils/Functions";
import Home from "./pages/Home.tsx";
import HistoricalJourney from "./pages/HistoricalJourney.tsx";
import SatelliteMissions from "./pages/SatelliteMissions.tsx";
import ComingSoonPage from "./pages/ComingSoon.tsx";
import NotFound from "./pages/NotFound.tsx";

const App = () => (
  <BrowserRouter basename={getBasename() || undefined}>
    <Routes>
      <Route element={<SiteLayout />}>
        <Route path="/" element={<Home />} />
        <Route path="/historical-journey" element={<HistoricalJourney />} />
        <Route path="/satellite-missions" element={<SatelliteMissions />} />
        <Route path="/:slug" element={<ComingSoonPage />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  </BrowserRouter>
);

export default App;
