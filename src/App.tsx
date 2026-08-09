import MainLayout from "./components/layout/MainLayout";
import Gallery from "./pages/Gallery/Gallery";
import Splash from "./pages/Splash";
import Timeline from "./pages/Timeline";
import Welcome from "./pages/Welcome";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";
import Letter from "./pages/Letter/Letter";
import Proposal from "./pages/Proposal/Proposal";

function App() {
  return (
    <MainLayout>
      <ScrollToTop />
      <Routes>
        <Route path="/" element={<Splash />} />
        <Route path="/welcome" element={<Welcome />} />
        <Route path="/timeline" element={<Timeline />} />
        <Route path="/gallery" element={<Gallery />} />
        <Route path="/letter" element={<Letter />} />
        <Route path="/proposal" element={<Proposal />} />
        <Route path="/celebration" element={<div>Celebrate</div>} />
      </Routes>
    </MainLayout>
  );
}
export default App;
