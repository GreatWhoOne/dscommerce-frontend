import "./styles.css";

import SearchBar from "../../../components/SearchBar/index";
import CatalogCard from "../../../components/CatalogCard/index";
import ButtonNextPage from "../../../components/ButtonNextPage/index";
import type { ProductDTO } from "../../../models/product";

export default function Catalog() {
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
  return (
    <>
      <main>
        <section id="catalog-section" className="dsc-container">
          <SearchBar />
          <div className="dsc-catalog-cards dsc-mb20 dsc-mt20">
            <CatalogCard product={product} />
            <CatalogCard product={product} />
            <CatalogCard product={product} />
            <CatalogCard product={product} />
            <CatalogCard product={product} />
            <CatalogCard product={product} />
            <CatalogCard product={product} />
            <CatalogCard product={product} />
          </div>
          <ButtonNextPage />
        </section>
      </main>
    </>
  );
}
