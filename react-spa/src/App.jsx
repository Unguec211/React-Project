import {Route, Routes, Link} from "react-router";

import MainLayout from "./Layouts/MainLayout";


import Home from "./pages/Home";
import About from "./pages/About";
import Login from "./pages/Login";
import Products from "./pages/Products";


function App() {


  return (
    <>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/products" element={<Products />} />
        </Route>
      </Routes>
   
    </>
  );
}

export default App;

