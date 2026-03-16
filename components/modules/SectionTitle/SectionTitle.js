import React from "react";

export default function SectionTitle({ title, desc }) {
  return (
    <div class="section-title">
      <h4 class="text-primary text-uppercase" style={{ letterSpacing: "5px" }}>
        {title}
      </h4>
      <h1 class="display-4">{desc}</h1>
    </div>
  );
}
