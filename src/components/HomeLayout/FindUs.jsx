import React from "react";
import { FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";

const FindUs = () => {
  return (
    <div>
      <h1>This Is My Find us page</h1>
      <div className="">
        <div className="join join-vertical w-full gap-2 mt-4">
          <button className="btn join-item bg-base-100 text-accent"><FaFacebook></FaFacebook> Facebook</button>
          <button className="btn join-item bg-base-100 text-accent"><FaYoutube></FaYoutube> YouTube</button>
          <button className="btn join-item bg-base-100 text-accent"><FaInstagram></FaInstagram> Instagram</button>
        </div>
      </div>
    </div>
  );
};

export default FindUs;
