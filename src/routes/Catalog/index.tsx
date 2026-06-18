import HeaderClient from "./../../components/HeaderClient/index";

import "./styles.css";

import computerImage from "../../assets/computer.png";
import SearchBar from "./../../components/SearchBar/index";
import CatalogCard from "./../../components/CatalogCard/index";
import ButtonNextPage from "./../../components/ButtonNextPage/index";
export default function Catalog() {
  return (
    <>
      <HeaderClient />
      <main>
        <section id="catalog-section" className="dsc-container">
          <SearchBar />
          <div className="dsc-catalog-cards dsc-mb20 dsc-mt20">
            <CatalogCard />
            <CatalogCard />
            <CatalogCard />
            <CatalogCard />
            <CatalogCard />
            <CatalogCard />
            <CatalogCard />
            <CatalogCard />
          </div>
          <ButtonNextPage />
        </section>
      </main>
    </>
  );
}
