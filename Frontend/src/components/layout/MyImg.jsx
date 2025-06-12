import React from "react";
import { LazyLoadImage } from "react-lazy-load-image-component";

function MyImg({ img }) {
  return (
    <div>
      <LazyLoadImage
        alt="pg_image"
        height="500px"
        src={img.secure_url} // use normal <img> attributes as props
        width="500px"
        loading="lazy"
      />
    </div>
  );
}

export default MyImg;
