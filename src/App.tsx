import MainLayout from "./components/layout/MainLayout";
import Gallery from "./pages/Gallery/Gallery";
import Splash from "./pages/Splash";
import Timeline from "./pages/Timeline";
import Welcome from "./pages/Welcome";
import { Routes, Route } from "react-router-dom";
import ScrollToTop from "./components/common/ScrollToTop";
import Letter from "./pages/Letter/Letter";

function App() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <MainLayout>
            <Splash />
          </MainLayout>
        }
      />
      <Route
        path="/welcome"
        element={
          <MainLayout>
            <Welcome />
          </MainLayout>
        }
      />
      <Route
        path="/timeline"
        element={
          <MainLayout>
            <ScrollToTop />
            <Timeline />
          </MainLayout>
        }
      />
      <Route
        path="/gallery"
        element={
          <MainLayout>
            <ScrollToTop />
            <Gallery />
          </MainLayout>
        }
      />
      <Route
        path="/letter"
        element={
          <MainLayout>
            <ScrollToTop />
            <Letter />
          </MainLayout>
        }
      />
    </Routes>
  );
}
export default App;
