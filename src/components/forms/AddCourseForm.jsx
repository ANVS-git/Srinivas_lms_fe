import { useState, useEffect } from "react";
import API from "../../api/axios";

function AddCourseForm() {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [categoryId, setCategoryId] = useState("");
  const [subcategoryId, setSubcategoryId] = useState("");
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [description, setDescription] = useState("");
  const [trainerName, setTrainerName] = useState("");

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

  useEffect(() => {
    const fetchSubcategories = async () => {
      if (!categoryId) {
        setSubcategories([]);
        return;
      }
      try {
        const res = await API.get(`/subcategory/getByCategory/${categoryId}`);
        setSubcategories(res.data.data);
      } catch (err) {
        console.error("Error fetching subcategories:", err.response?.data?.message || err.message);
      }
    };
    fetchSubcategories();
  }, [categoryId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!subcategoryId) {
      alert("Please select a subcategory!");
      return;
    }

    try {
      const token=localStorage.getItem("token");
      await API.post("/courses/addCourse", {
        title,
        description,
        trainerName,
        url,
        subcategoryId: parseInt(subcategoryId),
      },{
        headers:{
            Authorization: `Bearer ${token}`, 
        },
      });
      alert("Course added successfully!");

      setTitle("");
      setDescription("");
      setTrainerName("");
      setUrl("");
      setCategoryId("");
      setSubcategoryId("");
      setSubcategories([]);
    } catch (err) {
      console.error("Error adding course:", err.response?.data?.message || err.message);
      alert(err.response?.data?.message || "Error adding course!");
    }
  };

  return (
    <form className="form" onSubmit={handleSubmit}>
      <h3>Add Course</h3>

      <select value={categoryId} onChange={(e) => setCategoryId(e.target.value)} required>
        <option value="">Select Category</option>
        {categories.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>

      <select
        value={subcategoryId}
        onChange={(e) => setSubcategoryId(e.target.value)}
        required
        disabled={!categoryId}
      >
        <option value="">Select Subcategory</option>
        {subcategories.map((s) => (
          <option key={s.id} value={s.id}>
            {s.name}
          </option>
        ))}
      </select>

      <input
        type="text"
        placeholder="Course Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Trainer Name"
        value={trainerName}
        onChange={(e) => setTrainerName(e.target.value)}
        required
      />

      <input
          type="text"
          placeholder="Video Url"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          required
      />

      <textarea
        placeholder="Course Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        required
      ></textarea>

      <button type="submit">Add</button>
    </form>
  );
}

export default AddCourseForm;
