import React, { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addToCart } from '../features/cart/cartSlice';
import { fetchProducts } from '../services/productThunks';


const Product = () => {
  const dispatch = useDispatch();
  const { products, status, error } = useSelector((state) => state.products);

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  const handleAddToCart = (item) => {
    dispatch(addToCart(item));
  };

  if (status === 'loading') {
    return (
      <div className="container d-flex justify-content-center p-5">
        <div className="spinner-border" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (products === undefined) {
    return (
      <div className="container alert alert-danger mt-4" role="alert">
        Error: 'Something went wrong!'
      </div>
    );
  }

  if (status === 'failed') {
    return (
      <div className="container alert alert-danger mt-4" role="alert">
        Error: {error}
      </div>
    );
  }

  console.log('Products:', products);


  return (
    <div className="py-4">
      <div className="container">
        <div className="row g-4">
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
      </div>
    </div>
  );
};

export default Product;