import MainLayout from "./components/layout/MainLayout";
import Gallery from "./pages/Gallery/Gallery";
import Splash from "./pages/Splash";
import Timeline from "./pages/Timeline";
import Welcome from "./pages/Welcome";

function App() {
  return (
    <MainLayout>
      {/* <Splash /> */}
      {/* <Welcome /> */}
      <Timeline />
      {/* <Gallery /> */}
    </MainLayout>
  );
}
export default App;
