import MainLayout from "./components/layout/MainLayout";
import Gallery from "./pages/Gallery/Gallery";
import Splash from "./pages/Splash/Splash";
import Timeline from "./pages/Timeline/Timeline";
import Welcome from "./pages/Welcome/Welcome";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";
import Letter from "./pages/Letter/Letter";
import Proposal from "./pages/Proposal/Proposal";
import Celebration from "./pages/Celebration/Celebration";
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
        <Route path="/celebration" element={<Celebration />} />
      </Routes>
    </MainLayout>
  );
}
export default App;
