import { Routes, Route } from "react-router-dom";
import Home from "./../Components/Home";
import About from "./../Components/About";
import Service from "./../Components/Service";
import Products from "./../Components/Products";
import ProductDetails from "./../Components/ProductDetails";
import ServiceDetails from './../Components/ServiceDetails';

const Mainrouts = () => {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/products" element={<Products />} />
      <Route path="/products/details/:name" element={<ProductDetails />} />
      <Route path="/about" element={<About />} />
      <Route path="/service" element={<Service />}>
        <Route path="/service/details" element={<ServiceDetails />} />
      </Route>
    </Routes>
  );
};

export default Mainrouts;
