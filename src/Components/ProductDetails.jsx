
import { useNavigate, useParams } from 'react-router-dom';

const ProductDetails = () => {
  const navigate = useNavigate();
  const params = useParams();
  return (
    <div>
      <h1 className="text-5xl font-bold mb-10 mt-5">{params.name}</h1>
      <p className="text-xl">Here you can find the details of the product.</p>
      <button onClick={() => navigate(-1)} className="mt-2 bg-blue-500 text-white px-4 py-2 rounded cursor-pointer">Go back</button>
    </div>
  )
}

export default ProductDetails