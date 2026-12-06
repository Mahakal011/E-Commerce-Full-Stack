import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { fetchBrands } from "../services/brandThunks"; 
import { fetchProducts } from "../services/productThunks"; 

const BrandFilter = () => {
  const dispatch = useDispatch();
  const [selectedBrand, setSelectedBrand] = useState("");

  const { brands, status: brandsStatus } = useSelector((state) => state.brands);
  const { products, status: productsStatus, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchBrands());
  }, [dispatch]);

  const handleBrandChange = (event) => {
    const brandId = event.target.value;
    setSelectedBrand(brandId);
    dispatch(fetchProducts({ brandId }));
  };

  if (brandsStatus === "loading") return <div>Loading brands...</div>;
  if (productsStatus === "loading") return <div>Loading products...</div>;
  if (productsStatus === "failed") return <div>Error: {error}</div>;

  return (
    <div>
      <div className="mb-4">
        <label htmlFor="brand" className="form-label">
          Filter by Brand
        </label>
        <select
          id="brand"
          className="form-select"
          value={selectedBrand}
          onChange={handleBrandChange}
        >
          <option value="">All Brands</option>
          {brands.map((brand) => (
            <option key={brand.id} value={brand.id}>
              {brand.name}
            </option>
          ))}
        </select>
      </div>

      {products.length === 0 ? (
        <div className="alert alert-info">No products found</div>
      ) : (
        <div className="row g-4">
          {products.map((product) => (
            <div key={product.id} className="col-12 col-md-6 col-lg-4">
              <div className="card h-100 bg-dark text-light">
                <img
                  src={product.image}
                  className="card-img-top"
                  alt={product.name}
                  style={{ maxHeight: "200px", objectFit: "contain" }}
                />
                <div className="card-body">
                  <h5 className="card-title">{product.name}</h5>
                  <p className="card-text">{product.description}</p>
                  <span className="btn btn-primary">₹{product.price}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default BrandFilter;