import ProductCard from "@/components/modules/ProductCard/ProductCard";
import SectionTitle from "@/components/modules/SectionTitle/SectionTitle";

export default function MenuSection() {
  return (
    <div class="container-fluid pt-5">
      <div class="container">
        <SectionTitle title="Menu & Pricing" desc="Competitive Pricing" />
        <div class="row">
          <div class="col-lg-6">
            <h1 class="mb-5">Hot Coffee</h1>
            <ProductCard title="Black Coffee" img="menu-1.jpg" price={5} />
            <ProductCard title="Chocolete Coffee" img="menu-2.jpg" price={7} />
            <ProductCard title="Coffee With Milk" img="menu-3.jpg" price={9} />
          </div>
          <div class="col-lg-6">
            <h1 class="mb-5">Cold Coffee</h1>
            <ProductCard title="Black Coffee" img="menu-1.jpg" price={5} />
            <ProductCard title="Chocolete Coffee" img="menu-2.jpg" price={7} />
            <ProductCard title="Coffee With Milk" img="menu-3.jpg" price={9} />
          </div>
        </div>
      </div>
    </div>
  );
}
