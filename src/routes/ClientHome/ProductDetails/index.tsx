import ButtonInverse from "../../../components/ButtonInverse";
import ButtonPrimary from "../../../components/ButtonPrimary";
import ProductDetailsCard from "../../../components/ProductDetailsCard";
import type { ProductDTO } from "../../../models/product";

import "./styles.css";

const product: ProductDTO = {
  id: 1,
  name: "Computador Gamer",
  price: 5000.0,
  description: "Computador Gamer",
  imgUrl:
    "https://raw.githubusercontent.com/devsuperior/dscatalog-resources/refs/heads/master/backend/img/2-big.jpg",
  categories: [
    { id: 1, name: "Eletrônico" },
    { id: 2, name: "Computador" },
  ],
};

export default function ProductDetails() {
  return (
    <>
      <main>
        <section id="product-details-section" className="dsc-container">
          <ProductDetailsCard product={product} />
          <div className="dsc-btn-page-container">
            <ButtonPrimary text="Comprar" />
            <ButtonInverse text="Início" />
          </div>
        </section>
      </main>
    </>
  );
}
