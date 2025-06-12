import "./App.css";
import { Header, Footer } from "./components/index";
import { Outlet } from "react-router-dom";
// import Test from "../../test";
function App() {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
      {/* <Test/> */}
    </>
  );
}

export default App;
