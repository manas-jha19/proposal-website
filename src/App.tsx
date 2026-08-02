import MainLayout from "./components/layout/MainLayout";
import Splash from "./pages/Splash";
import Welcome from "./pages/Welcome";

function App() {
  return (
    <MainLayout>
      {/* <Splash /> */}
      <Welcome />
    </MainLayout>
  );
}
export default App;
