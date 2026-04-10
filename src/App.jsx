import "./App.css";
import { CustomFooter } from "./components/CustomFooter";
import { CustomHeader } from "./components/CustomHeader";
import { CustomMain } from "./components/CustomMain";
import { catalogo } from "./utils/data";

function App() {
  return (
    <>
      <CustomHeader></CustomHeader>
      <CustomMain catalogo={catalogo}></CustomMain>
      <CustomFooter></CustomFooter>
    </>
  );
}

export default App;
