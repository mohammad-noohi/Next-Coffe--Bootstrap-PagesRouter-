import React from "react";

export default function ProductCard({ img, title, price }) {
  return (
    <div class="row align-items-center mb-5">
      <div class="col-4 col-sm-3">
        <img class="w-100 rounded-circle mb-3 mb-sm-0" src={`/images/${img}`} alt="" />
        <h5 class="menu-price">${price}</h5>
      </div>
      <div class="col-8 col-sm-9">
        <h4>{title}</h4>
        <p class="m-0">Sit lorem ipsum et diam elitr est dolor sed duo guberg sea et et lorem dolor</p>
      </div>
    </div>
  );
}
