import { useEffect, useState } from "react";
import api from "../../api/api";

const emptyCategory = {
  name: "",
  slug: "",
  image: null,
};

function Categories() {
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);

  const [showAddForm, setShowAddForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  const [newCategory, setNewCategory] = useState(emptyCategory);

  // IMAGE URL

  const getImageUrl = (image) => {
    if (!image) return "";

    if (image.startsWith("http://") || image.startsWith("https://")) {
      return image;
    }

    return `http://localhost:8000${image.startsWith("/") ? image : `/${image}`}`;
  };

  // FETCH CATEGORIES

  useEffect(() => {
    let cancelled = false;

    const loadCategories = async () => {
      try {
        const response = await api.get("/categories");

        console.log("CATEGORY RESPONSE:", response.data);

        const data = Array.isArray(response.data)
          ? response.data
          : response.data.categories || [];

        if (!cancelled) {
          setCategories(data);
        }
      } catch (error) {
        console.error(
          "Failed to fetch categories:",
          error.response?.data || error.message
        );
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadCategories();

    return () => {
      cancelled = true;
    };
  }, []);

  // ADD CATEGORY

  const handleAddCategory = async (e) => {
    e.preventDefault();

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("name", newCategory.name.trim());
      formData.append("slug", newCategory.slug.trim().toLowerCase());

      // VERY IMPORTANT
      if (newCategory.image instanceof File) {
        formData.append("image", newCategory.image);
      }

      console.log("IMAGE FILE:", newCategory.image);
      console.log("IMAGE NAME:", newCategory.image?.name);

      const response = await api.post("/categories", formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      console.log("CREATED CATEGORY:", response.data);

      setCategories((prev) => [response.data.category, ...prev]);

      setNewCategory({
        ...emptyCategory,
      });

      setShowAddForm(false);

      alert("Category created successfully!");
    } catch (error) {
      console.error(
        "Failed to create category:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Failed to create category");
    }
  };

  // DELETE

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this category?"
    );

    if (!confirmDelete) return;

    try {
      const token = localStorage.getItem("token");

      await api.delete(`/categories/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      setCategories((prev) => prev.filter((category) => category._id !== id));

      alert("Category deleted successfully!");
    } catch (error) {
      console.error(
        "Delete category error:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Failed to delete category");
    }
  };

  // EDIT

  const handleEdit = (category) => {
    setEditingCategory({
      ...category,
      imageFile: null,
    });

    setShowAddForm(false);
  };

  // UPDATE

  const handleUpdate = async () => {
    if (!editingCategory) return;

    try {
      const token = localStorage.getItem("token");

      const formData = new FormData();

      formData.append("name", editingCategory.name.trim());

      formData.append("slug", editingCategory.slug.trim().toLowerCase());

      if (editingCategory.imageFile instanceof File) {
        formData.append("image", editingCategory.imageFile);
      }

      const response = await api.put(
        `/categories/${editingCategory._id}`,
        formData,
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      console.log("UPDATED CATEGORY:", response.data);

      setCategories((prev) =>
        prev.map((category) =>
          category._id === editingCategory._id
            ? response.data.category
            : category
        )
      );

      setEditingCategory(null);

      alert("Category updated successfully!");
    } catch (error) {
      console.error(
        "Update category error:",
        error.response?.data || error.message
      );

      alert(error.response?.data?.message || "Failed to update category");
    }
  };

  // LOADING

  if (loading) {
    return (
      <div className="flex min-h-75 items-center justify-center">
        <h1 className="text-2xl font-bold text-gray-700">
          Loading categories...
        </h1>
      </div>
    );
  }

  // UI

  return (
    <div>
      {/* HEADER */}

      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-800">
            Categories Management
          </h1>

          <p className="mt-2 text-gray-500">Manage your product categories.</p>
        </div>

        <button
          type="button"
          onClick={() => {
            setShowAddForm((prev) => !prev);
            setEditingCategory(null);
          }}
          className="rounded-lg bg-blue-600 px-5 py-3 font-medium text-white hover:bg-blue-700"
        >
          {showAddForm ? "Close" : "+ Add Category"}
        </button>
      </div>

      {/* ADD CATEGORY */}

      {showAddForm && (
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <h2 className="mb-6 text-2xl font-bold text-gray-800">
            Add Category
          </h2>

          <form
            onSubmit={handleAddCategory}
            className="grid grid-cols-1 gap-5 md:grid-cols-2"
          >
            {/* NAME */}

            <input
              type="text"
              placeholder="Category name"
              value={newCategory.name}
              onChange={(e) =>
                setNewCategory((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              required
            />

            {/* SLUG */}

            <input
              type="text"
              placeholder="Slug e.g. hoodies"
              value={newCategory.slug}
              onChange={(e) =>
                setNewCategory((prev) => ({
                  ...prev,
                  slug: e.target.value,
                }))
              }
              className="rounded-lg border border-gray-300 px-4 py-3 outline-none focus:border-blue-500"
              required
            />

            {/* IMAGE */}

            <div>
              <label className="mb-2 block text-sm font-medium text-gray-700">
                Category Image
              </label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;

                  console.log("SELECTED IMAGE:", file);

                  setNewCategory((prev) => ({
                    ...prev,
                    image: file,
                  }));
                }}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />

              {newCategory.image instanceof File && (
                <div className="mt-3">
                  <p className="mb-2 text-sm text-gray-500">Preview</p>

                  <img
                    src={URL.createObjectURL(newCategory.image)}
                    alt="Preview"
                    className="h-32 w-32 rounded-lg object-cover"
                  />
                </div>
              )}
            </div>

            {/* BUTTON */}

            <div className="flex items-end">
              <button
                type="submit"
                className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700"
              >
                Create Category
              </button>
            </div>
          </form>
        </div>
      )}

      {/* EDIT CATEGORY */}

      {editingCategory && (
        <div className="mt-8 rounded-xl bg-white p-6 shadow">
          <div className="mb-6 flex items-center justify-between">
            <h2 className="text-2xl font-bold text-gray-800">Edit Category</h2>

            <button
              type="button"
              onClick={() => setEditingCategory(null)}
              className="text-gray-500 hover:text-gray-800"
            >
              ✕
            </button>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {/* NAME */}

            <input
              type="text"
              value={editingCategory.name || ""}
              onChange={(e) =>
                setEditingCategory((prev) => ({
                  ...prev,
                  name: e.target.value,
                }))
              }
              className="rounded-lg border border-gray-300 px-4 py-3"
            />

            {/* SLUG */}

            <input
              type="text"
              value={editingCategory.slug || ""}
              onChange={(e) =>
                setEditingCategory((prev) => ({
                  ...prev,
                  slug: e.target.value,
                }))
              }
              className="rounded-lg border border-gray-300 px-4 py-3"
            />

            {/* IMAGE */}

            <div>
              <p className="mb-2 text-sm font-medium">Current Image</p>

              {editingCategory.image ? (
                <img
                  src={getImageUrl(editingCategory.image)}
                  alt={editingCategory.name}
                  className="mb-4 h-32 w-32 rounded-lg object-cover"
                />
              ) : (
                <div className="mb-4 flex h-32 w-32 items-center justify-center rounded-lg bg-gray-100 text-sm text-gray-400">
                  No image
                </div>
              )}

              <label className="mb-2 block text-sm font-medium">
                Change Image
              </label>

              <input
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={(e) => {
                  const file = e.target.files?.[0] || null;

                  setEditingCategory((prev) => ({
                    ...prev,
                    imageFile: file,
                  }));
                }}
                className="w-full rounded-lg border border-gray-300 px-4 py-3"
              />

              {editingCategory.imageFile instanceof File && (
                <img
                  src={URL.createObjectURL(editingCategory.imageFile)}
                  alt="New Preview"
                  className="mt-3 h-32 w-32 rounded-lg object-cover"
                />
              )}
            </div>

            {/* BUTTONS */}

            <div className="flex items-end gap-3">
              <button
                type="button"
                onClick={handleUpdate}
                className="rounded-lg bg-green-600 px-6 py-3 font-medium text-white hover:bg-green-700"
              >
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => setEditingCategory(null)}
                className="rounded-lg bg-gray-500 px-6 py-3 font-medium text-white hover:bg-gray-600"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {/* TABLE */}

      <div className="mt-8 overflow-x-auto rounded-xl bg-white shadow">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-6 py-4 text-left">Image</th>

              <th className="px-6 py-4 text-left">Name</th>

              <th className="px-6 py-4 text-left">Slug</th>

              <th className="px-6 py-4 text-left">Action</th>
            </tr>
          </thead>

          <tbody>
            {categories.length === 0 ? (
              <tr>
                <td
                  colSpan="4"
                  className="px-6 py-10 text-center text-gray-500"
                >
                  No categories found.
                </td>
              </tr>
            ) : (
              categories.map((category) => (
                <tr key={category._id} className="border-t">
                  {/* IMAGE */}

                  <td className="px-6 py-4">
                    {category.image ? (
                      <img
                        src={getImageUrl(category.image)}
                        alt={category.name}
                        className="h-16 w-16 rounded-lg object-cover"
                      />
                    ) : (
                      <div className="flex h-16 w-16 items-center justify-center rounded-lg bg-gray-100 text-xs text-gray-400">
                        No image
                      </div>
                    )}
                  </td>

                  {/* NAME */}

                  <td className="px-6 py-4 font-medium">{category.name}</td>

                  {/* SLUG */}

                  <td className="px-6 py-4 text-gray-500">{category.slug}</td>

                  {/* ACTION */}

                  <td className="px-6 py-4">
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => handleEdit(category)}
                        className="rounded-lg bg-blue-500 px-4 py-2 text-white hover:bg-blue-600"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(category._id)}
                        className="rounded-lg bg-red-500 px-4 py-2 text-white hover:bg-red-600"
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

export default Categories;
