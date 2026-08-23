import React, { useMemo, useState } from "react";
import Product from "../Components/Product";
import products from "../Data/products";

export default function ProductsPage() {
  const [selectedBrand, setSelectedBrand] = useState("All");
  const [maxPrice, setMaxPrice] = useState(20000);

  const brands = ["All", ...new Set(products.map((product) => product.brand))];

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const brandMatch =
        selectedBrand === "All" || product.brand === selectedBrand;

      const priceMatch = product.price <= maxPrice;

      return brandMatch && priceMatch;
    });
  }, [selectedBrand, maxPrice]);

  const clearFilters = () => {
    setSelectedBrand("All");
    setMaxPrice(20000);
  };

  return (
    <main className="products-page">
      <section className="products-page-header">
        <div className="container">
          <span>SHOEMART COLLECTION</span>
          <h1>All Shoes</h1>
          <p>
            Find the perfect pair for your style, comfort and everyday needs.
          </p>
        </div>
      </section>

      <section className="products-section">
        <div className="container">
          <div className="products-layout">

            {/* FILTER SIDEBAR */}
            <aside className="filter-sidebar">
              <div className="filter-header">
                <h3>Filters</h3>

                <button
                  type="button"
                  className="clear-filter"
                  onClick={clearFilters}
                >
                  Clear
                </button>
              </div>

              {/* BRAND */}
              <div className="filter-group">
                <h4>Brand</h4>

                {brands.map((brand) => (
                  <label className="filter-option" key={brand}>
                    <input
                      type="radio"
                      name="brand"
                      value={brand}
                      checked={selectedBrand === brand}
                      onChange={() => setSelectedBrand(brand)}
                    />

                    <span>{brand}</span>
                  </label>
                ))}
              </div>

              {/* PRICE */}
              <div className="filter-group">
                <div className="price-filter-heading">
                  <h4>Price</h4>
                  <span>₹{maxPrice.toLocaleString("en-IN")}</span>
                </div>

                <input
                  type="range"
                  min="0"
                  max="20000"
                  step="500"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(Number(e.target.value))}
                  className="price-range"
                />

                <div className="price-range-labels">
                  <span>₹0</span>
                  <span>₹20,000</span>
                </div>
              </div>
            </aside>

            {/* PRODUCTS */}
            <div className="products-content">
              <div className="products-topbar">
                <h2>
                  {filteredProducts.length}{" "}
                  {filteredProducts.length === 1 ? "Shoe" : "Shoes"}
                </h2>

                <span>
                  {selectedBrand !== "All" && `${selectedBrand} • `}
                  Up to ₹{maxPrice.toLocaleString("en-IN")}
                </span>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="row g-4">
                  {filteredProducts.map((product) => (
                    <div
                      className="col-12 col-sm-6 col-lg-4"
                      key={product.id}
                    >
                      <Product product={product} />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="no-products">
                  <h3>No shoes found</h3>
                  <p>
                    Try changing your brand or price filter.
                  </p>

                  <button
                    className="btn btn-warning"
                    onClick={clearFilters}
                  >
                    Clear Filters
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}