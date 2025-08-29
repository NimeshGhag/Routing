import { useNavigate } from "react-router-dom";

const ServiceDetails = () => {
  const navigate = useNavigate();
  return (
    <div>
      <h1 className="text-5xl font-semibold mb-10 mt-5">ServiceDetails</h1>
      <p className="mt-5 mb-2 text-xl">Here are the details of our services.</p>
      <button onClick={() => navigate(-1)} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer mb-5">Hide</button>
      <button onClick={() => navigate('/products')} className="bg-blue-500 text-white px-4 py-2 ml-2 rounded cursor-pointer mb-5">Show Products</button>
    </div>
  );
};

export default ServiceDetails;
