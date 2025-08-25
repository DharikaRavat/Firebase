import React from 'react';
import { Route, Routes } from 'react-router-dom';
import Home from '../Components/Home';
import Addproduct from '../Components/Addproduct';
import Login from '../components/Login';
import Product from '../Components/Product';
import Privatepage from '../Components/Privatepage';

const AllRoutes = () => {
  return (
    <Routes>
      <Route path="/Home" element={<Home />} />
      <Route
        path="/Addproduct"
        element={
          <Privatepage>
            <Addproduct />
          </Privatepage>
        }
      />
      <Route path="/product" element={<Product />} />
      <Route path="/login" element={<Login />} />
    </Routes>
  );
};

export default AllRoutes;
