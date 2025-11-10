import { assets, categories } from "../../assets/assets";
import { useContext, useState } from "react";
import { AppContext } from "../../context/AppContext";
import toast from "react-hot-toast";

const AddProduct = () => {
  const { axios } = useContext(AppContext);
  const [files, setFiles] = useState([]);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [offerPrice, setOfferPrice] = useState("");
  const [inStock, setInStock] = useState(true);
  const [descriptionPoints, setDescriptionPoints] = useState([""]);

  const handleDescriptionChange = (index, value) => {
    const newPoints = [...descriptionPoints];
    newPoints[index] = value;
    setDescriptionPoints(newPoints);
  };

  const addDescriptionPoint = () => {
    setDescriptionPoints([...descriptionPoints, ""]);
  };

  const removeDescriptionPoint = (index) => {
    if (descriptionPoints.length > 1) {
      const newPoints = descriptionPoints.filter((_, i) => i !== index);
      setDescriptionPoints(newPoints);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Validate form
    if (!name || !category || !price || !offerPrice || files.length === 0) {
      toast.error("Please fill all required fields");
      return;
    }
    
    if (parseFloat(offerPrice) > parseFloat(price)) {
      toast.error("Offer price cannot be greater than original price");
      return;
    }
    
    try {
      const formData = new FormData();
      formData.append("name", name);
      formData.append("description", JSON.stringify(descriptionPoints.filter(point => point.trim() !== "")));
      formData.append("category", category);
      formData.append("price", price);
      formData.append("offerPrice", offerPrice);
      formData.append("inStock", inStock);

      for (let i = 0; i < files.length; i++) {
        if (files[i]) {
          formData.append("image", files[i]);
        }
      }

      const { data } = await axios.post("/api/product/add-product", formData);
      if (data.success) {
        toast.success(data.message);
        // Reset form
        setName("");
        setDescriptionPoints([""]);
        setCategory("");
        setPrice("");
        setOfferPrice("");
        setInStock(true);
        setFiles([]);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error(error.message || "Failed to add product");
    }
  };

  return (
    <div className="py-8 max-w-4xl mx-auto">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Add New Product</h1>
      
      <form onSubmit={handleSubmit} className="bg-white rounded-lg shadow p-6">
        {/* Product Images */}
        <div className="mb-8">
          <label className="block text-lg font-medium text-gray-700 mb-4">Product Images</label>
          <div className="flex flex-wrap items-center gap-4">
            {Array(4)
              .fill("")
              .map((_, index) => (
                <div key={index} className="relative">
                  <label htmlFor={`image${index}`} className="cursor-pointer">
                    <input
                      onChange={(e) => {
                        const updatedFiles = [...files];
                        updatedFiles[index] = e.target.files[0];
                        setFiles(updatedFiles);
                      }}
                      accept="image/*"
                      type="file"
                      id={`image${index}`}
                      hidden
                    />
                    <div className="w-32 h-32 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
                      {files[index] ? (
                        <img
                          className="w-full h-full object-cover rounded-lg"
                          src={URL.createObjectURL(files[index])}
                          alt="Preview"
                        />
                      ) : (
                        <div className="text-center text-gray-400">
                          <svg className="mx-auto h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                          </svg>
                          <span className="text-xs mt-1">Upload</span>
                        </div>
                      )}
                    </div>
                  </label>
                  {files[index] && (
                    <button
                      type="button"
                      onClick={() => {
                        const updatedFiles = [...files];
                        updatedFiles[index] = null;
                        setFiles(updatedFiles);
                      }}
                      className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                    >
                      <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                      </svg>
                    </button>
                  )}
                </div>
              ))}
          </div>
          <p className="text-sm text-gray-500 mt-2">Upload up to 4 images. First image will be used as the main image.</p>
        </div>

        {/* Product Details */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="product-name">
              Product Name *
            </label>
            <input
              id="product-name"
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter product name"
              className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="category">
              Category *
            </label>
            <select
              id="category"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              required
            >
              <option value="">Select Category</option>
              {categories.map((cat, index) => (
                <option value={cat.path} key={index}>
                  {cat.path}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Pricing */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="product-price">
              Original Price ($) *
            </label>
            <input
              id="product-price"
              type="number"
              step="0.01"
              value={price}
              onChange={(e) => setPrice(e.target.value)}
              placeholder="0.00"
              className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              required
            />
          </div>

          <div>
            <label className="block text-lg font-medium text-gray-700 mb-2" htmlFor="offer-price">
              Offer Price ($) *
            </label>
            <input
              id="offer-price"
              type="number"
              step="0.01"
              value={offerPrice}
              onChange={(e) => setOfferPrice(e.target.value)}
              placeholder="0.00"
              className="w-full p-3 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
              required
            />
          </div>

          <div className="flex items-end">
            <div className="flex items-center">
              <input
                id="in-stock"
                type="checkbox"
                checked={inStock}
                onChange={(e) => setInStock(e.target.checked)}
                className="h-5 w-5 text-indigo-600 rounded focus:ring-indigo-500"
              />
              <label htmlFor="in-stock" className="ml-2 block text-lg font-medium text-gray-700">
                In Stock
              </label>
            </div>
          </div>
        </div>

        {/* Description */}
        <div className="mb-8">
          <label className="block text-lg font-medium text-gray-700 mb-2">
            Product Description *
          </label>
          <div className="space-y-3">
            {descriptionPoints.map((point, index) => (
              <div key={index} className="flex items-center">
                <input
                  type="text"
                  value={point}
                  onChange={(e) => handleDescriptionChange(index, e.target.value)}
                  placeholder={`Description point ${index + 1}`}
                  className="flex-1 p-3 border border-gray-300 rounded focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none"
                />
                {descriptionPoints.length > 1 && (
                  <button
                    type="button"
                    onClick={() => removeDescriptionPoint(index)}
                    className="ml-2 p-3 text-red-500 hover:text-red-700"
                  >
                    <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}
              </div>
            ))}
            <button
              type="button"
              onClick={addDescriptionPoint}
              className="flex items-center text-indigo-500 hover:text-indigo-700"
            >
              <svg className="h-5 w-5 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              Add description point
            </button>
          </div>
        </div>

        {/* Submit Button */}
        <div className="flex justify-end">
          <button 
            type="submit"
            className="px-8 py-3 bg-indigo-500 text-white font-medium rounded hover:bg-indigo-600 transition focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
          >
            Add Product
          </button>
        </div>
      </form>
    </div>
  );
};
export default AddProduct;