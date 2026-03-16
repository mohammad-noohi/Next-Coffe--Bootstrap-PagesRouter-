import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";

import React from "react";

export default function ServiceCard({ img, title, icon }) {
  return (
    <div class="col-lg-6 mb-5">
      <div class="row align-items-center">
        <div class="col-sm-5">
          <img class="img-fluid mb-3 mb-sm-0" src={`/images/${img}`} alt="" />
        </div>
        <div class="col-sm-7">
          <h4>
            <div className="service-icon">
              <FontAwesomeIcon icon={icon} />
            </div>
            <span>{title}</span>
          </h4>
          <p class="m-0">Sit lorem ipsum et diam elitr est dolor sed duo. Guberg sea et et lorem dolor sed est sit invidunt, dolore tempor diam ipsum takima erat tempor</p>
        </div>
      </div>
    </div>
  );
}
