import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/login-form";
import Register from "./components/register-form";
import Toastify from "./components/toastify";
import ProductForm from "./components/product-form";
import ProductList from "./components/product-list";

function App() {
  return (
    <BrowserRouter>
    <Toastify />
      <Routes>
        <Route path="/" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/product-form/add" element={<ProductForm />} />
        <Route path="/product-form/edit/:id" element={<ProductForm />} />
        <Route path="/product/list" element={<ProductList />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
