import { useState, useEffect } from "react";
import API from "../../api/axios";

function AddSubcategoryForm() {
  const [categories, setCategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [name, setName] = useState("");

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/category/getAllCategories");
        setCategories(res.data.data);
      } catch (err) {
        console.error("Error fetching categories:", err.response?.data?.message || err.message);
      }
    };
    fetchCategories();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!categoryId) {
      alert("Please select a category!");
      return;
    }

    try {
      const token=localStorage.getItem("token");
      await API.post("/subcategory/addSubcategory", {
        name,
        categoryId: parseInt(categoryId),
      },{
        headers:{
            Authorization: `Bearer ${token}`,
        }
      });
      alert("Subcategory added successfully!");
      setName("");
      setCategoryId("");
    } catch (err) {
      console.error("Error adding subcategory:", err.response?.data?.message || err.message);
      alert(err.response?.data?.message || "Error adding subcategory!");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Subcategory</h3>

      <select
        value={categoryId}
        onChange={(e) => setCategoryId(e.target.value)}
        required
      >
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Subcategory Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <button type="submit">Add Subcategory</button>
    </form>
  );
}

export default AddSubcategoryForm;
