import React, { useState } from "react";
import API from "../../api/axios";

function DeleteSubcategoryForm() {
    const [id,setId]=useState("");

    const handleSubmit = async(e) => {
        e.preventDefault();
        try{
            await API.delete(`/subcategory/deleteById/${id}`,{
                headers:{
                    Authorization: `Bearer ${localStorage.getItem("token")}`, 
                }
            });
             alert("Subcategory deleted successfully!.."); 
             setId(""); 
        }catch (err) {
      console.error(err.response?.data || err.message);

      // 🔽 Extract meaningful error message from backend response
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
    }
    return (
           <form className="form" onSubmit={handleSubmit}> 
                <h2>Delete SubCategory</h2>
                <input 
                      type="number"
                      placeholder="Enter SubcategoryId"
                      value={id}
                      onChange={(e)=> setId(e.target.value)}
                      required
                />
                <button type="submit">Delete</button>
           </form>
    );

}

export default DeleteSubcategoryForm;