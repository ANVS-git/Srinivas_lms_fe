import API from "../../api/axios";
import { useState } from "react";

function DeleteCategoryForm() {
  const [id, setId] = useState("");

     const handleSubmit=async(e) =>{
          e.preventDefault();
          try{
            await API.delete(`/category/deleteById/${id}`,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`,
                }
            });
            alert("Category deleted successfully!");
            setId("");
          }catch (err) {
      console.error(err.response?.data || err.message);

      let errorMessage = "Something went wrong!";
      if (err.response) {
        if (typeof err.response.data === "string") {
          errorMessage = err.response.data;
        } else if (err.response.data.message) {
          errorMessage = err.response.data.message;
        } else if (err.response.data.error) {
          errorMessage = err.response.data.error;
        }
      }

      alert(errorMessage);
    }
     }; 

     return (
           <form className="form" onSubmit={handleSubmit}> 
                <h2>Delete Category</h2>
                <input 
                        type="number" 
                        placeholder="Category ID"
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        required
                 />
                <button type="submit">Delete</button>
           </form>
     );
}

export default DeleteCategoryForm;