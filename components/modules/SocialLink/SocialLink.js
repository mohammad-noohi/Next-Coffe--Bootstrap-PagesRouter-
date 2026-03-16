import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import React from "react";

export default function SocialLink({ href, icon }) {
  return (
    <a class="btn btn-lg btn-outline-light btn-lg-square mr-2" href={href}>
      <FontAwesomeIcon icon={icon} />
    </a>
  );
}
