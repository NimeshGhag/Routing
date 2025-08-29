import { Outlet, useNavigate } from "react-router-dom";

const Service = () => {
  const navigate = useNavigate();
  const NavigateHandler = () => {
    navigate(`/service/details`);
  };
  return (
    <>
      <h1 className="text-5xl font-semibold mb-10 mt-5">Service</h1>
      <div className="flex flex-col gap-5 items-center">
        <p className="mt-5">
          We offer a variety of services to help you succeed.
        </p>
        <button
          onClick={NavigateHandler}
          className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer mb-5"
        >
          Learn More
        </button>
      </div>
      <hr className="mb-5"/>
      <Outlet />
    </>
  );
};

export default Service;
