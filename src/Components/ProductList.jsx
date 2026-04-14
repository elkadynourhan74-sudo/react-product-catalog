import ProductCard from "./ProductCard";
import Product from "../data/Product";

function ProductList() {
    return (
        <div className="product-list">
            {Product.map((item) => (
                <ProductCard
                    key={item.id}
                    name={item.name}
                    price={item.price}
                    description={item.description}
                    image={item.image}
                    inStock={item.inStock}
                />
            ))}
        </div>
    );
}
export default ProductList;


