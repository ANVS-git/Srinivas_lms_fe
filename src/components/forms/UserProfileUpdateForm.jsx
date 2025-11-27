import React, { useEffect, useState } from "react";
import Select from "react-select";
import API from "../../api/axios";
import axios from "axios";

function UserProfileUpdateForm({ userId, token, onClose }) {
  const userName=localStorage.getItem("username");
  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    houseNo: "",
    street: "",
    city: "",
    state: "",
    postalCode: "",
    country: "India",
  });

  const [stateOptions, setStateOptions] = useState([]);
  const [cityOptions, setCityOptions] = useState([]);

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await API.get(`/user/getById/${userId}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = res.data.data;
        setFormData({
          firstName: data.firstName || "",
          lastName: data.lastName || "",
          phoneNumber: data.phoneNumber || "",
          houseNo: data.houseNo || "",
          street: data.street || "",
          city: data.city || "",
          state: data.state || "",
          postalCode: data.postalCode || "",
          country: data.country || "India",
        });
      } catch (error) {
        console.error("Failed to fetch user data:", error);
      }
    };
    fetchUser();
  }, [userId, token]);

  useEffect(() => {
  const fetchStates = async () => {
    try {
      const res = await axios.post("https://countriesnow.space/api/v0.1/countries/states", {
        country: "India"
      });
      if (res.data && res.data.data && res.data.data.states) {
        const options = res.data.data.states.map((s) => ({ value: s.name, label: s.name }));
        setStateOptions(options);
      }
    } catch (error) {
      console.error("Failed to load states:", error);
    }
  };
  fetchStates();
}, []);

useEffect(() => {
  const fetchCities = async () => {
    if (!formData.state) return;
    try {
      const res = await axios.post("https://countriesnow.space/api/v0.1/countries/state/cities", {
        country: "India",
        state: formData.state
      });
      if (res.data && res.data.data) {
        const options = res.data.data.map((c) => ({ value: c, label: c }));
        setCityOptions(options);
      }
    } catch (error) {
      console.error("Failed to load cities:", error);
    }
  };
  fetchCities();
}, [formData.state]);


  const handleSubmit = async (e) => {
    e.preventDefault();

  if (formData.phoneNumber.length !== 10) {
    alert("Phone number must be exactly 10 digits.");
    return;
  }
  
    try {
      await API.put(`/user/updateUser/${userId}`, formData, {
        headers: { Authorization: `Bearer ${token}` },
      });
      alert("Profile updated successfully!");
      onClose();
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Failed to update profile");
    }
  };

   const rowStyle = {
    display: "flex",
    alignItems: "center",
    marginBottom: "10px",
  };
  const labelStyle = {
    width: "120px",
    fontWeight: "bold",
    marginRight: "10px",
  };
  const inputStyle = {
    flex: 1,
    padding: "5px",
  };


  return (
    <div className="popup">
      <div className="popup-content">
        <h3>Update Profile</h3>
         <p><b>User ID:</b> {userId}</p>
        <p><b>Username:</b> {userName}</p>
        <form className="form" onSubmit={handleSubmit}>
          
          <div style={rowStyle}>
            <label style={labelStyle}>First Name:</label>
            <input
              type="text"
              placeholder="First Name"
              value={formData.firstName}
              onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
              required
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Last Name:</label>
            <input
              type="text"
              placeholder="Last Name"
              value={formData.lastName}
              onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
              required
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Phone Number:</label>
            <input
              type="text"
              placeholder="Phone Number"
              value={formData.phoneNumber}
              onChange={(e)=> {
                 const value = e.target.value.replace(/\D/g, "");
                 setFormData({ ...formData, phoneNumber: value });
              }}
              required
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>House No:</label>
            <input
              type="text"
              placeholder="House No"
              value={formData.houseNo}
              onChange={(e) => setFormData({ ...formData, houseNo: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Street:</label>
            <input
              type="text"
              placeholder="Street"
              value={formData.street}
              onChange={(e) => setFormData({ ...formData, street: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>State:</label>
            <Select
            options={stateOptions}
            placeholder="Select State"
            value={stateOptions.find((opt) => opt.value === formData.state)}
            onChange={(opt) =>
              setFormData({ ...formData, state: opt.value, city: "" })
            }
            isSearchable
          />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>City:</label>
            <Select
            options={cityOptions}
            placeholder="Select City"
            value={cityOptions.find((opt) => opt.value === formData.city) || null}
            onChange={(opt) => setFormData({ ...formData, city: opt.value })}
            isSearchable
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Postal Code:</label>
            <input
              type="text"
              placeholder="Postal Code"
              value={formData.postalCode}
              onChange={(e) => setFormData({ ...formData, postalCode: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={rowStyle}>
            <label style={labelStyle}>Country:</label>
            <input
              type="text"
              placeholder="Country"
              value={formData.country}
              onChange={(e) => setFormData({ ...formData, country: e.target.value })}
              style={inputStyle}
            />
          </div>

          <div style={{ marginTop: "15px" }}>
            <button type="submit" style={{ marginRight: "10px" }}>Update</button>
            <button className="btn cancel-btn" onClick={onClose}>Close</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default UserProfileUpdateForm;
