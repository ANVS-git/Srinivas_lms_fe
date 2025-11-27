import { useEffect, useState, useCallback } from "react";
import API from "../api/axios";

function CategoryList({ showIds = false }) {
  const [categories, setCategories] = useState([]);
  const [subcategories, setSubcategories] = useState([]);
  const [courses, setCourses] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);
  const [selectedSubcategory, setSelectedSubcategory] = useState(null);
  const [enrollments, setEnrollments] = useState({});
  const [categorySearch, setCategorySearch] = useState("");
  const [subcategorySearch, setSubcategorySearch] = useState("");
  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [isSubcategoryOpen, setIsSubcategoryOpen] = useState(false);

  const userId = localStorage.getItem("userId");
  const role = localStorage.getItem("role");

  // Filter categories based on search
  const filteredCategories = categories.filter(cat =>
    cat.name.toLowerCase().includes(categorySearch.toLowerCase())
  );

  // Filter subcategories based on search
  const filteredSubcategories = subcategories.filter(sub =>
    sub.name.toLowerCase().includes(subcategorySearch.toLowerCase())
  );

  // Fetch user enrolled courses
  const fetchUserEnrolledCourses = useCallback(async () => {
    try {
      const res = await API.get(`/enrollment/user/${userId}/courses`);
      const enrollmentMap = {};
      res.data.data.forEach((enroll) => {
      enrollmentMap[enroll.course.id] = {
        ...enroll,
          status: enroll.status?.toUpperCase() // normalize to uppercase
        };
      });
      setEnrollments(enrollmentMap);
    } catch (err) {
      console.error("Failed to fetch enrolled courses", err);
    }
  }, [userId]);

  // Fetch categories on mount
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await API.get("/category/getAllCategories");
        setCategories(res.data.data || res.data);
      } catch (error) {
        console.error("Failed to fetch categories", error);
      }
    };
    fetchCategories();

    if (role === "ROLE_USER") {
      fetchUserEnrolledCourses();
    }
  }, [role, fetchUserEnrolledCourses]);

  const handleCategorySelect = async (category) => {
    setSelectedCategory(category);
    setCategorySearch(category.name);
    setIsCategoryOpen(false);
    setSelectedSubcategory(null);
    setSubcategorySearch("");
    setCourses([]);
    
    try {
      const res = await API.get(`/subcategory/getByCategory/${category.id}`);
      setSubcategories(res.data.data || res.data);
    } catch (error) {
      console.error("Failed to fetch subcategories", error);
      setSubcategories([]);
    }
  };

  const handleSubcategorySelect = async (subcategory) => {
    setSelectedSubcategory(subcategory);
    setSubcategorySearch(subcategory.name);
    setIsSubcategoryOpen(false);
    
    try {
      const res = await API.get(`/courses/getBySubcategory/${subcategory.id}`);
      setCourses(res.data.data || res.data);
    } catch (error) {
      console.error("Failed to fetch courses", error);
      setCourses([]);
    }
  };

  const handleCategorySearchChange = (e) => {
    setCategorySearch(e.target.value);
    setIsCategoryOpen(true);
  };

  const handleSubcategorySearchChange = (e) => {
    setSubcategorySearch(e.target.value);
    setIsSubcategoryOpen(true);
  };

  const clearCategorySelection = () => {
    setSelectedCategory(null);
    setCategorySearch("");
    setSubcategories([]);
    setSelectedSubcategory(null);
    setSubcategorySearch("");
    setCourses([]);
    setIsCategoryOpen(false);
    setIsSubcategoryOpen(false);
  };

  const clearSubcategorySelection = () => {
    setSelectedSubcategory(null);
    setSubcategorySearch("");
    setCourses([]);
    setIsSubcategoryOpen(false);
  };

  const handleEnrollClick = async (courseId) => {
    const existingEnrollment = enrollments[courseId];

    if (existingEnrollment) {
      if (existingEnrollment.status === "PENDING") {
        alert("You already sent an enroll request for this course.");
        return;
      }
      if (existingEnrollment.status === "APPROVED") {
        alert("You are already enrolled in this course.");
        return;
      }
    }

    try {
      const res = await API.post(`/enrollment/enroll`, {
        userId: Number(userId),
        courseId: Number(courseId),
      });

      const newEnrollment = res.data.data;
      setEnrollments({
        ...enrollments,
        [newEnrollment.course.id]: newEnrollment,
      });

      alert("Enroll request sent successfully!");
    } catch (err) {
      console.error("Enrollment failed:", err);
      alert("Enrollment failed: " + (err.response?.data?.message || err.message));
    }
  };

  return (
    <div className="category-container">
      <h2>Browse Courses</h2>
      
      {/* Category Search Dropdown */}
      <div className="dropdown-container">
        <label htmlFor="category-search">Select Category</label>
        <div className="searchable-dropdown">
          <div className="dropdown-input-container">
            <input
              id="category-search"
              type="text"
              placeholder="Search categories..."
              value={categorySearch}
              onChange={handleCategorySearchChange}
              onFocus={() => setIsCategoryOpen(true)}
              className="dropdown-input"
            />
            {selectedCategory && (
              <button 
                type="button" 
                className="dropdown-clear-btn"
                onClick={clearCategorySelection}
              >
                ×
              </button>
            )}
          </div>
          
          {isCategoryOpen && filteredCategories.length > 0 && (
            <div className="dropdown-list">
              {filteredCategories.map((cat) => (
                <div
                  key={cat.id}
                  className="dropdown-item"
                  onClick={() => handleCategorySelect(cat)}
                >
                  <span className="dropdown-item-text">{cat.name}</span>
                  {showIds && <span className="dropdown-item-id">ID: {cat.id}</span>}
                </div>
              ))}
            </div>
          )}
          
          {isCategoryOpen && filteredCategories.length === 0 && categorySearch && (
            <div className="dropdown-list">
              <div className="dropdown-no-results">No categories found</div>
            </div>
          )}
        </div>
      </div>

      {/* Subcategory Search Dropdown */}
      {selectedCategory && (
        <div className="dropdown-container">
          <label htmlFor="subcategory-search">Select Subcategory</label>
          <div className="searchable-dropdown">
            <div className="dropdown-input-container">
              <input
                id="subcategory-search"
                type="text"
                placeholder="Search subcategories..."
                value={subcategorySearch}
                onChange={handleSubcategorySearchChange}
                onFocus={() => setIsSubcategoryOpen(true)}
                className="dropdown-input"
                disabled={!selectedCategory}
              />
              {selectedSubcategory && (
                <button 
                  type="button" 
                  className="dropdown-clear-btn"
                  onClick={clearSubcategorySelection}
                >
                  ×
                </button>
              )}
            </div>
            
            {isSubcategoryOpen && filteredSubcategories.length > 0 && (
              <div className="dropdown-list">
                {filteredSubcategories.map((sub) => (
                  <div
                    key={sub.id}
                    className="dropdown-item"
                    onClick={() => handleSubcategorySelect(sub)}
                  >
                    <span className="dropdown-item-text">{sub.name}</span>
                    {showIds && <span className="dropdown-item-id">ID: {sub.id}</span>}
                  </div>
                ))}
              </div>
            )}
            
            {isSubcategoryOpen && filteredSubcategories.length === 0 && subcategorySearch && (
              <div className="dropdown-list">
                <div className="dropdown-no-results">No subcategories found</div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Selected Category & Subcategory Info */}
      {(selectedCategory || selectedSubcategory) && (
        <div className="selection-info">
          {selectedCategory && (
            <div className="selected-item">
              <strong>Category:</strong> {selectedCategory.name}
              {showIds && <span className="item-id"> (ID: {selectedCategory.id})</span>}
            </div>
          )}
          {selectedSubcategory && (
            <div className="selected-item">
              <strong>Subcategory:</strong> {selectedSubcategory.name}
              {showIds && <span className="item-id"> (ID: {selectedSubcategory.id})</span>}
            </div>
          )}
        </div>
      )}

      {/* Courses Display */}
      {selectedSubcategory && courses.length > 0 && (
        <>
          <h3>Available Courses</h3>
          <div className="cards-container course-grid">
            {courses.map((course) => {
              const enrollment = enrollments[course.id];
              return (
                <div key={course.id} className="card course-card">
                  <div className="course-card-header">
                    <h4>{course.title}</h4>
                    {showIds && <span className="course-id">ID: {course.id}</span>}
                  </div>
                  <p className="course-description">{course.description}</p>
                  <div className="course-meta">
                    <span className="course-trainer">Trainer: {course.trainerName}</span>
                  </div>
                  
                  {role === "ROLE_USER" && (
                    <div className="course-actions">
                      {enrollment ? (
                        <>
                          {enrollment.status?.toUpperCase() === "PENDING" && (
                            <button className="btn btn-secondary" disabled>
                              Enroll Requested
                            </button>
                          )}
                          {enrollment.status?.toUpperCase() === "APPROVED" && (
                            <a 
                              href={course.url} 
                              target="_blank" 
                              rel="noopener noreferrer" 
                              className="btn btn-success"
                            >
                              Go to Course  
                            </a>
                          )}
                          {enrollment.status?.toUpperCase() === "REJECTED" && (
                            <button 
                              className="btn btn-warning" 
                              onClick={() => handleEnrollClick(course.id)}
                            >
                              Enroll Again
                            </button>
                          )}
                        </>
                      ) : (
                        <button 
                          className="btn btn-primary" 
                          onClick={() => handleEnrollClick(course.id)}
                        >
                          Enroll Now
                        </button>
                      )}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </>
      )}

      {selectedSubcategory && courses.length === 0 && (
        <div className="no-courses">
          <p>No courses found for this subcategory.</p>
        </div>
      )}
    </div>
  );
}

export default CategoryList;