import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import TestimonialCard from "@/components/modules/TestimonialCard/TestimonialCard";

export default function TestimonialSection() {
  return (
    <div class="container-fluid py-5">
      <div class="container">
        <SectionTitle title="Testimonial" desc="Our Clients Say" />
        <div class="owl-carousel testimonial-carousel">
          <TestimonialCard img="testimonial-1.jpg" title="Client Name" job="Proffession" />
          <TestimonialCard img="testimonial-2.jpg" title="Client Name" job="Proffession" />
          <TestimonialCard img="testimonial-3.jpg" title="Client Name" job="Proffession" />
          <TestimonialCard img="testimonial-4.jpg" title="Client Name" job="Proffession" />
        </div>
      </div>
    </div>
  );
}
