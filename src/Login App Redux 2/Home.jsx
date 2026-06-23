import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./userSlice"; // isto folder Login App Redux 2

const Home = () => {
  const dispatch = useDispatch();
  const { user } = useSelector((state) => state.user);

  return (
    <div className="w-full py-4">
      <div className="max-w-[1640px] flex items-center justify-center flex-col mx-auto px-4">
        <div className="text-center">
          <h1 className="text-4xl py-8 pb-4 md:text-5xl font-bold">
            Welcome {user.username}
          </h1>
          <button
            onClick={() => dispatch(logout())}
            className="mx-auto w-[140px] border my-4 rounded-lg p-2 cursor-pointer"
          >
            Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Home;
