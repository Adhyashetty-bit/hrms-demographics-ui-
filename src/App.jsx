import Sidebar from "./layouts/Sidebar/sidebar";
import TopBar from "./layouts/TopBar/TopBar";
import "./App.css";
import DemographicsView from "./pages/DemographicsView";
import DemographicsEdit from "./pages/DemographicsEdit";
import { useLocation } from "react-router-dom";
import Contentarea from "./layouts/Contentarea/Contentarea"

function App() {

  const location = useLocation();

  console.log(location, "locations")

  const isViewPage = location.pathname === "/demographics/view";
  const isEditPage = location.pathname === "/demographics/edit";

  return (
    <div>
      <TopBar />
      <div style={{ display: "flex", flexDirection: "row" }}>
        <Sidebar />
        {!isViewPage && !isEditPage && <Contentarea />}
        {isViewPage && <DemographicsView />}
        {isEditPage && <DemographicsEdit />}
      </div>
    </div>
  );
}

export default App;