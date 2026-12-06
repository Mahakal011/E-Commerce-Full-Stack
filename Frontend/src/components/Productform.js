import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addProduct } from '../redux/action';

const ProductForm = () => {
  const dispatch = useDispatch();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState({ type: '', text: '' });
  const [productData, setProductData] = useState({
    title: '',
    price: '',
    description: '',
    imgSrc: '',
    category: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage({ type: '', text: '' });

    try {
      // Validate price is a positive number
      if (isNaN(productData.price) || Number(productData.price) <= 0) {
        throw new Error('Price must be a positive number');
      }

      // Validate image URL
      if (productData.imgSrc) {
        try {
          new URL(productData.imgSrc);
        } catch {
          throw new Error('Please enter a valid image URL');
        }
      }

      await dispatch(addProduct(productData));
      
      setMessage({ 
        type: 'success', 
        text: 'Product added successfully!' 
      });
      
      // Reset form
      setProductData({
        title: '',
        price: '',
        description: '',
        imgSrc: '',
        category: ''
      });
    } catch (error) {
      console.error('Error adding product:', error);
      setMessage({ 
        type: 'error', 
        text: error.message || 'Failed to add product. Please try again.' 
      });
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProductData(prev => ({
      ...prev,
      [name]: name === 'price' ? value.replace(/[^0-9.]/g, '') : value
    }));
  };

  return (
    <div className="container my-4">
      <div className="row justify-content-center">
        <div className="col-md-8">
          <div className="card shadow">
            <div className="card-header bg-primary text-white">
              <h5 className="mb-0">Add New Product</h5>
            </div>
            <div className="card-body">
              {message.text && (
                <div className={`alert alert-${message.type === 'success' ? 'success' : 'danger'} alert-dismissible fade show`} role="alert">
                  {message.text}
                  <button type="button" className="btn-close" onClick={() => setMessage({ type: '', text: '' })}></button>
                </div>
              )}
              
              <form onSubmit={handleSubmit} className="needs-validation" noValidate>
                <div className="row">
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Product Name*</label>
                    <input
                      type="text"
                      className="form-control"
                      name="title"
                      value={productData.title}
                      onChange={handleChange}
                      placeholder="Enter product name"
                      required
                      minLength="3"
                    />
                    <div className="invalid-feedback">
                      Please provide a product name (minimum 3 characters).
                    </div>
                  </div>
                  
                  <div className="col-md-6 mb-3">
                    <label className="form-label">Price (₹)*</label>
                    <input
                      type="text"
                      className="form-control"
                      name="price"
                      value={productData.price}
                      onChange={handleChange}
                      placeholder="Enter price"
                      required
                      pattern="^\d*\.?\d+$"
                    />
                    <div className="invalid-feedback">
                      Please provide a valid price.
                    </div>
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Description</label>
                  <textarea
                    className="form-control"
                    name="description"
                    value={productData.description}
                    onChange={handleChange}
                    placeholder="Enter product description"
                    rows="3"
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">Image URL*</label>
                  <input
                    type="url"
                    className="form-control"
                    name="imgSrc"
                    value={productData.imgSrc}
                    onChange={handleChange}
                    placeholder="Enter image URL"
                    required
                  />
                  <div className="invalid-feedback">
                    Please provide a valid image URL.
                  </div>
                </div>

                <div className="mb-3">
                  <label className="form-label">Category*</label>
                  <select
                    className="form-select"
                    name="category"
                    value={productData.category}
                    onChange={handleChange}
                    required
                  >
                    <option value="">Select a category</option>
                    <option value="electronics">Electronics</option>
                    <option value="clothing">Clothing</option>
                    <option value="books">Books</option>
                    <option value="home">Home & Kitchen</option>
                    <option value="other">Other</option>
                  </select>
                  <div className="invalid-feedback">
                    Please select a category.
                  </div>
                </div>

                <div className="d-grid">
                  <button 
                    type="submit" 
                    className="btn btn-primary"
                    disabled={loading}
                  >
                    {loading ? (
                      <>
                        <span className="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>
                        Adding Product...
                      </>
                    ) : 'Add Product'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductForm;