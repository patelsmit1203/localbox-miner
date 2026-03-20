import { useState, useEffect } from "react";
import "./App.css";
function App() {
  const [products, setProducts] = useState([]);
  const [form, setForm] = useState({
    name: "",
    price: "",
    image: "",
    description: "",
  });

  const [editIndex, setEditIndex] = useState(null);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("products"));
    if (data) setProducts(data);
  }, []);

  useEffect(() => {
    localStorage.setItem("products", JSON.stringify(products));
  }, [products]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = () => {
    if (!form.name || !form.price) return;

    if (editIndex !== null) {
      const updated = [...products];
      updated[editIndex] = form;
      setProducts(updated);
      setEditIndex(null);
    } else {
      setProducts([...products, form]);
    }

    setForm({
      name: "",
      price: "",
      image: "",
      description: "",
    });
  };

  const handleDelete = (index) => {
    const filtered = products.filter((_, i) => i !== index);
    setProducts(filtered);
  };

  const handleEdit = (index) => {
    setForm(products[index]);
    setEditIndex(index);
  };

  return (
    <div className="app">
      <h1>🛒 LocalBox Miner</h1>

      <div className="form">
        <input
          name="name"
          placeholder="Product Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="price"
          placeholder="Price"
          value={form.price}
          onChange={handleChange}
        />
        <input
          name="image"
          placeholder="Image URL"
          value={form.image}
          onChange={handleChange}
        />
        <input
          name="description"
          placeholder="Description"
          value={form.description}
          onChange={handleChange}
        />

        <button onClick={handleSubmit}>
          {editIndex !== null ? "Update Product" : "Add Product"}
        </button>
      </div>

      <div className="products">
        {products.map((p, i) => (
          <div className="card" key={i}>
            <img src={p.image} alt="" />
            <h3>{p.name}</h3>
            <p>{p.price}</p>
            <p>{p.description}</p>

            <div className="btns">
              <button onClick={() => handleEdit(i)}>Edit</button>
              <button onClick={() => handleDelete(i)}>Delete</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default App;