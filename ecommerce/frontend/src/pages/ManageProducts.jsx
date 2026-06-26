import { Edit, Plus, Trash2, X } from "lucide-react";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import api from "../api/axios";
import Spinner from "../components/Spinner";
import { formatPrice, getImageUrl } from "../utils/imageUrl";

const emptyForm = { title: "", description: "", category: "", price: "", stock: "", image: "" };

const ManageProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [file, setFile] = useState(null);

  const loadProducts = async () => {
    setLoading(true);
    try {
      const { data } = await api.get("/products");
      setProducts(data);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const resetForm = () => {
    setEditing(null);
    setForm(emptyForm);
    setFile(null);
  };

  const startEdit = (product) => {
    setEditing(product.id);
    setForm({
      title: product.title,
      description: product.description,
      category: product.category,
      price: product.price,
      stock: product.stock,
      image: product.image,
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const formData = new FormData();
    Object.entries(form).forEach(([key, value]) => formData.append(key, value));
    if (file) formData.append("image", file);

    try {
      if (editing) {
        await api.put(`/products/${editing}`, formData);
        toast.success("Product updated");
      } else {
        await api.post("/products", formData);
        toast.success("Product added");
      }
      resetForm();
      loadProducts();
    } catch (error) {
      toast.error(error.response?.data?.message || "Product save failed");
    }
  };

  const deleteProduct = async (id) => {
    if (!confirm("Delete this product?")) return;
    await api.delete(`/products/${id}`);
    toast.success("Product deleted");
    loadProducts();
  };

  return (
    <section className="container-pad py-10">
      <h1 className="text-4xl font-black">Manage Products</h1>
      <form onSubmit={handleSubmit} className="mt-8 rounded-lg bg-white p-5 shadow-sm">
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-bold">{editing ? "Edit product" : "Add product"}</h2>
          {editing && (
            <button type="button" className="btn-secondary px-3" onClick={resetForm} title="Cancel editing">
              <X size={18} />
            </button>
          )}
        </div>
        <div className="grid gap-4 md:grid-cols-2">
          <input className="field" placeholder="Title" required value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} />
          <input className="field" placeholder="Category" required value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} />
          <input className="field" type="number" step="0.01" placeholder="Price" required value={form.price} onChange={(e) => setForm({ ...form, price: e.target.value })} />
          <input className="field" type="number" placeholder="Stock" required value={form.stock} onChange={(e) => setForm({ ...form, stock: e.target.value })} />
          <input className="field md:col-span-2" placeholder="Image URL or upload a file below" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
          <input className="field md:col-span-2" type="file" accept="image/*" onChange={(e) => setFile(e.target.files[0])} />
          <textarea className="field md:col-span-2" rows="4" placeholder="Description" required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} />
        </div>
        <button className="btn-primary mt-5" type="submit">
          <Plus size={18} />
          {editing ? "Update Product" : "Add Product"}
        </button>
      </form>

      {loading ? (
        <Spinner />
      ) : (
        <div className="mt-8 overflow-x-auto rounded-lg bg-white shadow-sm">
          <table className="w-full min-w-[860px] text-left text-sm">
            <thead className="bg-stone-100 text-stone-700">
              <tr>
                <th className="p-4">Product</th>
                <th className="p-4">Category</th>
                <th className="p-4">Price</th>
                <th className="p-4">Stock</th>
                <th className="p-4">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100">
              {products.map((product) => (
                <tr key={product.id}>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img src={getImageUrl(product.image)} alt={product.title} className="h-14 w-14 rounded-md object-cover" />
                      <span className="font-semibold">{product.title}</span>
                    </div>
                  </td>
                  <td className="p-4">{product.category}</td>
                  <td className="p-4">{formatPrice(product.price)}</td>
                  <td className="p-4">{product.stock}</td>
                  <td className="p-4">
                    <div className="flex gap-2">
                      <button className="btn-secondary px-3" onClick={() => startEdit(product)} title="Edit product">
                        <Edit size={16} />
                      </button>
                      <button className="btn-secondary px-3 text-rose-600" onClick={() => deleteProduct(product.id)} title="Delete product">
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
};

export default ManageProducts;
