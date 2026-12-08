import { BrowserRouter, Routes, Route } from "react-router-dom";
import Assets from "./pages/Assets.tsx";
import Builds from "./pages/Builds.tsx";
import Layout from "./Layout.tsx";
import Home from "./pages/Home.tsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />}></Route>
          <Route path="/assets" element={<Assets />} />
          <Route path="/builds" element={<Builds />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
