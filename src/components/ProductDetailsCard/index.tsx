import computerImage from "../../assets/computer.png";
import "./styles.css";
import ProductCategory from "./../ProductCategory/index";
import type { ProductDTO } from "../../models/product";

type ProductDetailsCardProps = {
  product: ProductDTO;
};

export default function ProductDetailsCard({
  product,
}: ProductDetailsCardProps) {
  return (
    <div className="dsc-card dsc-mb20">
      <div className="dsc-product-details-top dsc-line-bottom">
        <img src={product.imgUrl} alt="Computador" />
      </div>
      <div className="dsc-product-details-bottom">
        <h3>R$ {product.price.toFixed(2)}</h3>
        <h4>{product.name}</h4>
        <p>{product.description}</p>
        <div className="dsc-category-container">
          {product.categories.map((category) => (
            <ProductCategory name={category.name} key={category.id} />
          ))}
        </div>
      </div>
    </div>
  );
}
