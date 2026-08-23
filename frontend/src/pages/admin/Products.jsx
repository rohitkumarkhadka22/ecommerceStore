import { useEffect, useState } from "react";
import api, { getAllProducts } from "../../api/api";

const SERVER_URL = "http://localhost:8000";

const emptyProduct = {
  name: "",
  description: "",
  price: "",
  category: "",
  gender: "unisex",
  image: null,
  stock: "",
  is_new_arrival: false,
};

function Products() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState(null);

  const [newProduct, setNewProduct] = useState(emptyProduct);

  // =====================================================
  // IMAGE URL
  // =====================================================

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `${SERVER_URL}${image.startsWith("/") ? image : `/${image}`}`;
  };

  // =====================================================
  // FETCH PRODUCTS + CATEGORIES
  // =====================================================

  useEffect(() => {
    let cancelled = false;

    const loadProductsAndCategories = async () => {
      try {
        const [productsResponse, categoriesResponse] = await Promise.all([
          getAllProducts(),
          api.get("/categories"),
        ]);

        console.log("Products:", productsResponse.data);
        console.log("Categories:", categoriesResponse.data);

        const productData =
          productsResponse.data?.products || productsResponse.data || [];

        const categoryData =
          categoriesResponse.data?.categories || categoriesResponse.data || [];

        if (!cancelled) {
          setProducts(Array.isArray(productData) ? productData : []);
          setCategories(Array.isArray(categoryData) ? categoryData : []);
        }
      } catch (error) {
        if (!cancelled) {
          console.error(
            "Failed to fetch products/categories:",
            error.response?.data || error.message
          );
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadProductsAndCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // =====================================================
  // RESET ADD FORM
  // =====================================================

  const resetAddForm = () => {
    setNewProduct({
      ...emptyProduct,
    });
  };

  // =====================================================
  // CLOSE ADD FORM
  // =====================================================

  const closeAddForm = () => {
    resetAddForm();
    setShowAddForm(false);
  };

  // =====================================================
  // ADD PRODUCT
  // =====================================================

  const handleAddProduct = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("name", newProduct.name.trim());
      formData.append("description", newProduct.description.trim());
      formData.append("price", Number(newProduct.price));
      formData.append("category", newProduct.category);
      formData.append("gender", newProduct.gender);
      formData.append("stock", Number(newProduct.stock || 0));

      formData.append(
        "is_new_arrival",
        newProduct.is_new_arrival ? "true" : "false"
      );

      if (newProduct.image instanceof File) {
        formData.append("image", newProduct.image);
      }

      const response = await api.post("/products", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("Product created:", response.data);

      const createdProduct = response.data?.product;

      if (createdProduct) {
        setProducts((prevProducts) => [createdProduct, ...prevProducts]);
      }

      resetAddForm();
      setShowAddForm(false);

      alert("Product created successfully!");
    } catch (error) {
      console.error(
        "Failed to create product:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to create product"
      );
    }
  };

  // =====================================================
  // DELETE PRODUCT
  // =====================================================

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/products/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setProducts((prevProducts) =>
        prevProducts.filter((product) => product._id !== id)
      );

      if (editingProduct?._id === id) {
        setEditingProduct(null);
      }

      alert("Product deleted successfully!");
    } catch (error) {
      console.error(
        "Failed to delete product:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Failed to delete product");
    }
  };

  // =====================================================
  // OPEN EDIT
  // =====================================================

  const handleEdit = (product) => {
    const categoryId =
      typeof product.category === "object"
        ? product.category?._id || ""
        : product.category || "";

    setEditingProduct({
      ...product,

      category: categoryId,

      gender: product.gender || "unisex",

      price: product.price ?? "",

      stock: product.stock ?? "",

      is_new_arrival:
        product.is_new_arrival === true || product.is_new_arrival === "true",

      imageFile: null,
    });

    setShowAddForm(false);
  };

  // =====================================================
  // UPDATE PRODUCT
  // =====================================================

  const handleUpdate = async () => {
    if (!editingProduct) return;

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("name", (editingProduct.name || "").trim());

      formData.append("description", (editingProduct.description || "").trim());

      formData.append("price", Number(editingProduct.price || 0));

      formData.append("category", editingProduct.category || "");

      formData.append("gender", editingProduct.gender || "unisex");

      formData.append("stock", Number(editingProduct.stock || 0));

      formData.append(
        "is_new_arrival",
        editingProduct.is_new_arrival ? "true" : "false"
      );

      if (editingProduct.imageFile instanceof File) {
        formData.append("image", editingProduct.imageFile);
      }

      console.log(
        "Updating:",
        editingProduct._id,
        "New Arrival:",
        editingProduct.is_new_arrival
      );

      const response = await api.put(
        `/products/${editingProduct._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("Product updated:", response.data);

      const updatedProduct = response.data?.product;

      if (updatedProduct) {
        setProducts((prevProducts) =>
          prevProducts.map((product) =>
            product._id === editingProduct._id ? updatedProduct : product
          )
        );
      }

      setEditingProduct(null);

      alert("Product updated successfully!");
    } catch (error) {
      console.error(
        "Failed to update product:",
        error.response?.data || error.message
      );

      alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Failed to update product"
      );
    }
  };

  // =====================================================
  // LOADING
  // =====================================================

  if (loading) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-700">
          Loading products...
        </h1>
      </div>
    );
  }

  // =====================================================
  // UI
  // =====================================================

  return (
    <div className="pb-10">
      {/* =================================================
          HEADER
      ================================================= */}

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Products Management
          </h1>

          <p className="mt-2 text-gray-500">Manage all products.</p>
        </div>

        <button
          type="button"
          onClick={() => {
            if (showAddForm) {
              closeAddForm();
            } else {
              setShowAddForm(true);
              setEditingProduct(null);
            }
          }}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white transition hover:bg-blue-700"
        >
          {showAddForm ? "Close" : "+ Add Product"}
        </button>
      </div>

      {/* =================================================
          ADD PRODUCT
      ================================================= */}

      {showAddForm && (
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-800">Add Product</h2>

            <p className="mt-1 text-sm text-gray-500">
              Add a new product to your store.
            </p>
          </div>

          <form
            onSubmit={handleAddProduct}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {/* NAME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Name
              </label>

              <input
                type="text"
                placeholder="e.g. Classic Denim Jacket"
                value={newProduct.name}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    name: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* DESCRIPTION */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <input
                type="text"
                placeholder="Product description"
                value={newProduct.description}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* PRICE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Price
              </label>

              <input
                type="number"
                min="0"
                placeholder="2500"
                value={newProduct.price}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    price: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                required
              />
            </div>

            {/* CATEGORY */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={newProduct.category}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    category: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
                required
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* GENDER */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Gender
              </label>

              <select
                value={newProduct.gender}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    gender: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>

            {/* STOCK */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Stock
              </label>

              <input
                type="number"
                min="0"
                placeholder="20"
                value={newProduct.stock}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    stock: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* IMAGE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Image
              </label>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;

                  setNewProduct({
                    ...newProduct,
                    image: file,
                  });
                }}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />

              {newProduct.image instanceof File && (
                <div className="mt-4">
                  <p className="mb-2 text-sm text-gray-500">Image Preview</p>

                  <img
                    src={URL.createObjectURL(newProduct.image)}
                    alt="Preview"
                    className="h-32 w-32 rounded-lg object-cover"
                  />
                </div>
              )}
            </div>

            {/* NEW ARRIVAL */}

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-300 px-4 py-3">
              <input
                type="checkbox"
                checked={newProduct.is_new_arrival}
                onChange={(e) =>
                  setNewProduct({
                    ...newProduct,
                    is_new_arrival: e.target.checked,
                  })
                }
                className="h-4 w-4"
              />

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Add to New Arrivals
                </p>

                <p className="text-xs text-gray-500">
                  Show this product in the New Arrivals section.
                </p>
              </div>
            </label>

            {/* BUTTONS */}

            <div className="flex items-center gap-3 md:col-span-2">
              <button
                type="submit"
                className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700"
              >
                Create Product
              </button>

              <button
                type="button"
                onClick={closeAddForm}
                className="rounded-lg bg-gray-500 px-6 py-3 font-medium text-white transition hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </form>
        </div>
      )}

      {/* =================================================
          EDIT PRODUCT
      ================================================= */}

      {editingProduct && (
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">Edit Product</h2>

              <p className="mt-1 text-sm text-gray-500">
                Update product information.
              </p>
            </div>

            <button
              type="button"
              onClick={() => setEditingProduct(null)}
              className="text-xl text-gray-500 transition hover:text-gray-800"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* NAME */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Product Name
              </label>

              <input
                type="text"
                value={editingProduct.name || ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    name: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* DESCRIPTION */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Description
              </label>

              <input
                type="text"
                value={editingProduct.description || ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    description: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* PRICE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Price
              </label>

              <input
                type="number"
                min="0"
                value={editingProduct.price ?? ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    price: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* CATEGORY */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category
              </label>

              <select
                value={editingProduct.category || ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    category: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="">Select Category</option>

                {categories.map((category) => (
                  <option key={category._id} value={category._id}>
                    {category.name}
                  </option>
                ))}
              </select>
            </div>

            {/* GENDER */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Gender
              </label>

              <select
                value={editingProduct.gender || "unisex"}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    gender: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              >
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="unisex">Unisex</option>
              </select>
            </div>

            {/* STOCK */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Stock
              </label>

              <input
                type="number"
                min="0"
                value={editingProduct.stock ?? ""}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    stock: e.target.value,
                  })
                }
                className="w-full rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              />
            </div>

            {/* IMAGE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Current Image
              </label>

              {editingProduct.image ? (
                <img
                  src={getImageUrl(editingProduct.image)}
                  alt={editingProduct.name}
                  className="mb-4 h-32 w-32 rounded-lg object-cover"
                />
              ) : (
                <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-lg bg-gray-100 text-sm text-gray-400">
                  No image
                </div>
              )}

              <label className="mb-2 block text-sm font-medium text-gray-700">
                Change Image
              </label>

              <input
                type="file"
                accept=".jpg,.jpeg,.png,.webp,image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;

                  setEditingProduct({
                    ...editingProduct,
                    imageFile: file,
                  });
                }}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />

              {editingProduct.imageFile instanceof File && (
                <div className="mt-4">
                  <p className="mb-2 text-sm text-gray-500">
                    New Image Preview
                  </p>

                  <img
                    src={URL.createObjectURL(editingProduct.imageFile)}
                    alt="New Preview"
                    className="h-32 w-32 rounded-lg object-cover"
                  />
                </div>
              )}
            </div>

            {/* NEW ARRIVAL */}

            <label className="flex cursor-pointer items-center gap-3 rounded-lg border border-gray-300 px-4 py-3">
              <input
                type="checkbox"
                checked={editingProduct.is_new_arrival === true}
                onChange={(e) =>
                  setEditingProduct({
                    ...editingProduct,
                    is_new_arrival: e.target.checked,
                  })
                }
                className="h-4 w-4"
              />

              <div>
                <p className="text-sm font-semibold text-gray-800">
                  Show in New Arrivals
                </p>

                <p className="text-xs text-gray-500">
                  Enable or remove this product from New Arrivals.
                </p>
              </div>
            </label>

            {/* BUTTONS */}

            <div className="flex gap-3 md:col-span-2">
              <button
                type="button"
                onClick={handleUpdate}
                className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white transition hover:bg-green-700"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditingProduct(null)}
                className="rounded-lg bg-gray-500 px-6 py-3 font-medium text-white transition hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* =================================================
          PRODUCTS TABLE
      ================================================= */}

      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full min-w-225">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">Image</th>

              <th className="px-6 py-4 text-left">Name</th>

              <th className="px-6 py-4 text-left">Description</th>

              <th className="px-6 py-4 text-left">Category</th>

              <th className="px-6 py-4 text-left">Price</th>

              <th className="px-6 py-4 text-left">Stock</th>

              <th className="px-6 py-4 text-left">New Arrival</th>

              <th className="px-6 py-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {products.length === 0 ? (
              <tr>
                <td
                  colSpan="8"
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No products found.
                </td>
              </tr>
            ) : (
              products.map((product) => (
                <tr
                  key={product._id}
                  className="border-t transition hover:bg-gray-50"
                >
                  {/* IMAGE */}

                  <td className="px-6 py-4">
                    {product.image ? (
                      <img
                        src={getImageUrl(product.image)}
                        alt={product.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                        No image
                      </div>
                    )}
                  </td>

                  {/* NAME */}

                  <td className="px-6 py-4 font-medium text-gray-800">
                    {product.name}
                  </td>

                  {/* DESCRIPTION */}

                  <td className="max-w-75 px-6 py-4 text-gray-600">
                    <p className="truncate">{product.description}</p>
                  </td>

                  {/* CATEGORY */}

                  <td className="px-6 py-4 text-gray-700">
                    {typeof product.category === "object"
                      ? product.category?.name || "N/A"
                      : categories.find(
                          (category) => category._id === product.category
                        )?.name || "N/A"}
                  </td>

                  {/* PRICE */}

                  <td className="px-6 py-4 font-medium">Rs. {product.price}</td>

                  {/* STOCK */}

                  <td className="px-6 py-4">{product.stock}</td>

                  {/* NEW ARRIVAL */}

                  <td className="px-6 py-4">
                    {product.is_new_arrival === true ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
                        Yes
                      </span>
                    ) : (
                      <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                        No
                      </span>
                    )}
                  </td>

                  {/* ACTION */}

                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(product)}
                        className="rounded-lg bg-blue-500 px-4 py-2 text-white transition hover:bg-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(product._id)}
                        className="rounded-lg bg-red-500 px-4 py-2 text-white transition hover:bg-red-600"
                      >
                        Delete
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default Products;
