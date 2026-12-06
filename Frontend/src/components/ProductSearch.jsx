import React, { useEffect, useState } from 'react';
import { addToCart } from '../features/cart/cartSlice';
import { useDispatch, useSelector } from 'react-redux';
import { fetchCategories } from '../services/categoryThunks';
import { fetchProducts } from '../services/productThunks';
import { fetchBrands } from '../services/brandThunks';


const ProductSearch = () => {
  const dispatch = useDispatch();

  const [selectedCategory, setSelectedCategory] = useState('');
  const [selectedRange, setSelectedRange] = useState(80000);
  const [selectedBrands, setSelectedBrands] = useState([]);

  const { categories } = useSelector((state) => state.categories);
  const { brands } = useSelector((state) => state.brands);
  const { products, status, error, searchQuery } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchCategories());
    dispatch(fetchBrands());
  }, []);

  const handleRangeChange = (e) => {
    const range = e.target.value;
    setSelectedRange(range);
    dispatch(fetchProducts({
      searchQuery: "",
      categoryId: selectedCategory,
      minRange: 10000,
      maxRange: range,
      brandIds: selectedBrands
    }));
  }

  const handleBrandChange = (event) => {
    const brandId = parseInt(event.target.value);
    const isChecked = event.target.checked;

    const updatedBrands = isChecked
      ? [...selectedBrands, brandId]
      : selectedBrands.filter((item) => item !== brandId);

    setSelectedBrands(updatedBrands);
    console.log("Updated Brands:", updatedBrands)

    dispatch(fetchProducts({
      searchQuery: searchQuery,
      categoryId: selectedCategory,
      minRange: 10000,
      maxRange: selectedRange,
      brandIds: updatedBrands, // Pass updated brands
    }));
  };

  const handleCategoryChange = (event) => {
    const category = event.target.value;
    setSelectedCategory(category);
    dispatch(fetchProducts({
      searchQuery: "",
      categoryId: category,
      minRange: 10000,
      maxRange: selectedRange,
      brandIds: selectedBrands
    }));
  };

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  if (status === 'loading') return <div>Loading...</div>;
  if (status === 'failed') return <div>Error: {error}</div>;
  // if (products.length <= 0) return <div>No results found.</div>;

  return (
    <div className="row">
      <div className="col-lg-2 p-4">
        <h5 className="text-uppercase text-white">Filters</h5>

        <div class="mb-3 mt-3">
          <label htmlFor="category" className="form-label">Filter by category</label>
          <select name="category" className="form-select" value={selectedCategory} onChange={handleCategoryChange}>
            <option key="0" value="0">All</option>
            {categories.map(category => {
              return <option key={category.id} value={category.id}>{category.name}</option>
            })}
          </select>
        </div>
        <div className="container ">
          <form action="">
            <label htmlfor="customRange" className="form-label">Custom range</label>
            <p>Min: 10000, Max: 80000</p>
            <input
              type="range"
              min="10000"
              max="80000"
              value={selectedRange}
              onChange={handleRangeChange}
              className="form-range"
              name="points"

            />
            <p>Selected Range: {selectedRange}</p>
          </form>
        </div>

        <div>
          <h5>BRAND</h5>
          {/* <ul className="list-unstyled"><li><input type="checkbox" /> Apple</li><li><input type="checkbox" /> Samsung</li><li><input type="checkbox" /> Xiaomi</li><li><input type="checkbox" /> Oppo</li><li><input type="checkbox" /> Infinix</li><li><input type="checkbox" /> Poco</li><li><input type="checkbox" /> Realme</li><li><input type="checkbox" /> OnePlus</li> */}
          <ul className="list-unstyled">
            {brands.map(brand => (
              <li key={brand.id}>
                <input
                  type="checkbox"
                  id={`brand-${brand.id}`}
                  key={brand.id}
                  value={brand.id}
                  checked={selectedBrands.includes(parseInt(brand.id))}
                  onChange={handleBrandChange}
                />
                <label htmlFor={`brand-${brand.id}`} className="ms-2">

                  {brand.name}
                </label>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="col-lg-10">
        {products.length === 0 ? (
          <h3 style={{textAlign: "center", marginTop: "10%"}}>No products found</h3>
        ) : (
          <div className="row g-4 py-4">
            {products.map((item) => (
              <div key={item.id} className="col-12 col-md-6 col-lg-4">
                <div className="card h-100 bg-dark text-light">
                  <div className="p-3 text-center">
                    <img
                      src={item.image}
                      className="card-img-top"
                      alt={item.name}
                      style={{ maxHeight: '200px', objectFit: 'contain' }}
                    />
                  </div>
                  <div className="card-body d-flex flex-column">
                    <h5 className="card-title">{item.name}</h5>
                    <p className="card-text flex-grow-1">{item.description}</p>
                    <div className="d-flex justify-content-between align-items-center mt-3">
                      <span className="btn btn-primary">₹{item.price}</span>
                      <button
                        className="btn btn-warning"
                        onClick={() => handleAddToCart(item)}
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>


  );
};

export default ProductSearch;