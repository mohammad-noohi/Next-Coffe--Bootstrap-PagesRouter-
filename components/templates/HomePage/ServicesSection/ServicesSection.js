import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";
import ServiceCard from "@/components/modules/ServiceCard/ServiceCard";
import { faAward, faCoffee, faTable, faTruck } from "@fortawesome/free-solid-svg-icons";

export default function ServicesSection() {
  return (
    <div class="container-fluid pt-5">
      <div class="container">
        <SectionTitle title="Our Services" desc="Fresh & Organic Beans" />
        <div class="row">
          <ServiceCard icon={faTruck} img="service-1.jpg" title="Fastest Door Delivery" />
          <ServiceCard icon={faCoffee} img="service-2.jpg" title="Fresh Coffee Beans" />
          <ServiceCard icon={faAward} img="service-3.jpg" title="Best Quality Coffee" />
          <ServiceCard icon={faTable} img="service-4.jpg" title="Online Table Booking" />
        </div>
      </div>
    </div>
  );
}
