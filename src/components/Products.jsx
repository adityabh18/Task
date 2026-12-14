
import products from "../data/products.js";
import ProductCard from "./ProductCard";

function Products() {
  return (
    <section className="section products-section" id="products">

      <div className="container">

        <div className="section-heading reveal">

          <div>
            <span className="eyebrow">
              WHAT WE MANUFACTURE
            </span>

            <h2>
              Two-wheeler parts.
              <em> Made to fit the market.</em>
            </h2>
          </div>

          <p>
            Explore our range of injection-moulded
            replacement components for supported
            motorcycle and scooter models.
          </p>

        </div>

        <div className="product-grid">

          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
            />
          ))}

        </div>

        <div className="product-footer">
          <span>Looking for a specific part or model?</span>

          <a className="under-link" href="#contact">
            Tell us what you need →
          </a>
        </div>

      </div>

    </section>
  );
}

export default Products;
