
import { ArrowUpRight } from "lucide-react";

function ProductCard({ product }) {
  return (
    <article className="product-card reveal">

      <div className="product-image">

        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
        />

        <span className="product-tag">
          {product.tag}
        </span>

        <span className="product-number">
          0{product.id}
        </span>

      </div>

      <div className="product-content">

        <h3>{product.name}</h3>

        <p>{product.description}</p>

        <a
          href="#contact"
          aria-label={`Enquire about ${product.name}`}
        >
          <ArrowUpRight size={19} />
        </a>

      </div>

    </article>
  );
}

export default ProductCard;
