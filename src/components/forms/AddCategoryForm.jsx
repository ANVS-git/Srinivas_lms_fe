
import { useState } from "react";
import API from "../../api/axios";

function AddCategoryForm() {
  const [name, setName] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem("token");
      await API.post("/category/addCategory", { name },{
        headers:{
            Authorization: `Bearer ${token}`, 
        },
      });
      alert("Category added successfully!");
      setName("");
    } catch (error) {
         console.error("Error adding category:", error.response ? error.response.data : error.message);
         alert(error.response?.data?.message || error.message || "Error adding category!");
    }

  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Category</h3>
      <input
        type="text"
        placeholder="Category Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      <button type="submit">Add</button>
    </form>
  );
}

export default AddCategoryForm;
