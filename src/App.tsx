import GenomeViewerTest from "./testComp";
import RootLayoutTest from "./RootLayoutTest";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";

import "react-tabs/style/react-tabs.css";
import RootLayoutTest2 from "./RootLayoutTest2";

function App() {
  return (
    <div style={{ padding: "20px", fontFamily: "Arial, sans-serif" }}>
      <h1 style={{ fontSize: "36px", fontWeight: "bold" }}>
        Welcome to the Wuepgg Package/Embedded Test
      </h1>

      <RootLayoutTest />
    </div>
  );
}

export default App;
