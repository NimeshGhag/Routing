import { useNavigate } from "react-router-dom";

const Products = () => {
  const navigate = useNavigate();
  const NavigateHandler = (name) => {
    navigate(`/products/details/${name}`);
  }
  return (
    <>
      <h1 className="text-5xl font-bold mb-10 mt-5">Products</h1>
      <div className="grid gap-10">
        <div className="flex gap-5">
          <h1 className="text-3xl ">product 1</h1>
          <button onClick={() => NavigateHandler("product 1")} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
            Details
          </button>
        </div>
        <div className="flex gap-5">
          <h1 className="text-3xl ">product 2</h1>
          <button onClick={() => NavigateHandler("product 2")} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
            Details
          </button>
        </div>
        <div className="flex gap-5">
          <h1 className="text-3xl ">product 3</h1>
          <button onClick={() => NavigateHandler("product 3")} className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">
            Details
          </button>
        </div>
      </div>
    </>
  );
};

export default Products;
