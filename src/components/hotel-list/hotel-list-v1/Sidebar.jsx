// import { useState, useEffect } from "react";
// import InputRange from "react-input-range";
// import axios from "axios";
// import SearchBox from "../sidebar/SearchBox";
// import LocalityFilter from "../sidebar/LocalityFilter";

// const Sidebar = ({
//   onFilterChange,
//   searchParams = {},
//   allCategories = [],
//   handleCategoryDropDownChange,
//   sidebarRegions,
//   setSidebarRegions,
//   api
// }) => {
//   const [capacity, setCapacity] = useState(searchParams.venue_rate || { min: 100, max: 1800 });
//   const [vegPlatePrice, setVegPlatePrice] = useState(searchParams.veg_package_price || { min: 100, max: 1800 });
//   const [nonVegPlatePrice, setNonVegPlatePrice] = useState(searchParams.non_veg_package_price || { min: 100, max: 1800 });

//   const [isCategoryOpen, setIsCategoryOpen] = useState(false);
//   const [hoveredCategory, setHoveredCategory] = useState(null);
//   const [selectedLocalities, setSelectedLocalities] = useState([]);

//   useEffect(() => {
//     if (searchParams.city_name) {
//       fetchCityIdByName(searchParams.city_name);
//     }
//   }, [searchParams.city_name]);

//   const fetchCityIdByName = async (cityName) => {
//     try {
//       const res = await axios.get(`${api}/api/city/get-cities`);
//       const cities = res.data.results;

//       const matchedCity = cities.find(
//         (city) => city.city_name.toLowerCase() === cityName.toLowerCase()
//       );

//       if (matchedCity) {
//         fetchRegions(matchedCity.city_id);
//       }
//     } catch (error) {
//       console.error("Failed to fetch city ID by name", error);
//     }
//   };

//   const fetchRegions = async (city_id) => {
//     if (city_id !== undefined && city_id !== "") {
//       try {
//         const response = await axios.get(
//           `${api}/api/region/get-regions-by-city-id/${city_id}`
//         );

//         if (response.data.success) {
//           const regions = response.data.results;
//           setSidebarRegions(regions); // <-- update sidebar regions correctly
//         }
//       } catch (error) {
//         console.error("Failed to fetch regions", error);
//         setSidebarRegions([]);
//       }
//     }
//   };

//   const handleSelectLocality = (name) => {
//     const updated = selectedLocalities.includes(name)
//       ? selectedLocalities.filter((item) => item !== name)
//       : [...selectedLocalities, name];

//     setSelectedLocalities(updated);
//     onFilterChange(updated.join(","), "region_name");
//   };

//   const handleOnChange = (value) => {
//     setCapacity(value);
//     onFilterChange(value, "venue_rate");
//   };

//   const handleVegPlatePriceChange = (value) => {
//     setVegPlatePrice(value);
//     onFilterChange(value, "veg_package_price");
//   };

//   const handleNonVegPlatePriceChange = (value) => {
//     setNonVegPlatePrice(value);
//     onFilterChange(value, "non_veg_package_price");
//   };

//   const renderSelectedCategory = () => {
//     if (!searchParams.venue_categories || searchParams.venue_categories.length === 0) {
//       return <span style={styles.placeholderText}>Select Categories</span>;
//     }
//     return searchParams.venue_categories.map((category, index) => (
//       <span key={index} style={styles.categoryChip}>
//         {category}
//         <span
//           onClick={(e) => {
//             e.stopPropagation();
//             handleCategoryDropDownChange({ category_name: category });
//           }}
//           style={styles.closeIcon}
//         >
//           ×
//         </span>
//       </span>
//     ));
//   };

//   const styles = {
//     container: {
//       width: '100%',
//       maxWidth: '384px',
//       backgroundColor: '#ffffff',
//       borderRadius: '8px',
//       boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
//       padding: '24px',
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '32px'
//     },
//     section: {
//       display: 'flex',
//       flexDirection: 'column',
//       gap: '16px'
//     },
//     heading: {
//       fontSize: '18px',
//       fontWeight: '600',
//       color: '#111827',
//       margin: '0'
//     },
//     dropdownButton: {
//       width: '100%',
//       display: 'flex',
//       alignItems: 'center',
//       justifyContent: 'space-between',
//       backgroundColor: '#ffffff',
//       border: '1px solid #d1d5db',
//       borderRadius: '8px',
//       padding: '12px 16px',
//       cursor: 'pointer'
//     },
//     categoryChip: {
//       display: 'inline-flex',
//       alignItems: 'center',
//       padding: '4px 12px',
//       marginRight: '8px',
//       marginBottom: '8px',
//       borderRadius: '9999px',
//       fontSize: '12px',
//       fontWeight: '500',
//       backgroundColor: 'rgba(194, 30, 86, 0.1)',
//       color: '#C21E56'
//     },
//     dropdownMenu: {
//       position: 'absolute',
//       zIndex: '10',
//       marginTop: '4px',
//       width: '100%',
//       backgroundColor: '#ffffff',
//       boxShadow: '0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)',
//       borderRadius: '6px',
//       padding: '4px 0',
//       maxHeight: '240px',
//       overflow: 'auto'
//     },
//     dropdownItem: (selected, hovered) => ({
//       padding: '8px 16px',
//       cursor: 'pointer',
//       fontSize: '14px',
//       color: selected ? '#C21E56' : '#111827',
//       backgroundColor: selected
//         ? 'rgba(194, 30, 86, 0.1)'
//         : hovered
//         ? 'rgba(194, 30, 86, 0.05)'
//         : '#ffffff'
//     }),
//     rangeValue: {
//       fontSize: '14px',
//       fontWeight: '500',
//       color: '#6b7280'
//     },
//     placeholderText: {
//       color: '#9ca3af',
//       fontSize: '14px'
//     },
//     closeIcon: {
//       width: '12px',
//       height: '12px',
//       color: '#C21E56',
//       marginLeft: '4px',
//       cursor: 'pointer'
//     }
//   };

//   return (
//     <div style={styles.container}>
//       {/* Search */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Search by Clinic Name</h3>
//         <SearchBox
//           onFilterChange={onFilterChange}
//           name="venue_name"
//           placeholder="e.g. Vivanta by Taj"
//         />
//       </div>

//       {/* Category Dropdown */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Categories</h3>
//         <div style={{ position: 'relative' }}>
//           <button
//             onClick={() => setIsCategoryOpen(!isCategoryOpen)}
//             style={styles.dropdownButton}
//           >
//             <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center' }}>
//               {renderSelectedCategory()}
//             </div>
//             <svg
//               style={{
//                 width: '20px',
//                 height: '20px',
//                 color: '#6b7280',
//                 transform: isCategoryOpen ? 'rotate(180deg)' : 'rotate(0deg)',
//                 transition: 'transform 0.2s ease'
//               }}
//               viewBox="0 0 20 20"
//               fill="currentColor"
//             >
//               <path
//                 fillRule="evenodd"
//                 d="M5.293 7.293a1 1 0 011.414 0L10 10.586l3.293-3.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 5.293 5.707a1 1 0 010-1.414z"
//                 clipRule="evenodd"
//               />
//             </svg>
//           </button>

//           {isCategoryOpen && (
//             <div style={styles.dropdownMenu}>
//               {allCategories.map((category, index) => {
//                 const isSelected = searchParams.venue_categories?.includes(category.category_name);
//                 return (
//                   <div
//                     key={index}
//                     style={styles.dropdownItem(isSelected, hoveredCategory === index)}
//                     onMouseEnter={() => setHoveredCategory(index)}
//                     onMouseLeave={() => setHoveredCategory(null)}
//                     onClick={() => handleCategoryDropDownChange(category)}
//                   >
//                     {category.category_name}
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Locality Filter */}
//       <LocalityFilter
//         localities={sidebarRegions}
//         selectedLocalities={selectedLocalities}
//         onSelect={handleSelectLocality}
//         onClear={() => {
//           setSelectedLocalities([]);
//           onFilterChange("", "region_name");
//         }}
//         onSearch={(text) => console.log("Searching:", text)}
//       />

//       {/* Capacity */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Rental Cost</h3>
//         <div style={{ padding: '0 8px' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
//             <span style={styles.rangeValue}>{capacity.min} - {capacity.max}</span>
//           </div>
//           <InputRange
//             formatLabel={() => ``}
//             minValue={0}
//             step={100}
//             maxValue={2000}
//             value={capacity}
//             onChange={handleOnChange}
//             trackStyle={{ backgroundColor: '#E5E7EB', height: '6px', borderRadius: '3px' }}
//             activeTrackStyle={{ backgroundColor: '#C21E56', height: '6px', borderRadius: '3px' }}
//             thumbStyle={{ backgroundColor: '#C21E56', borderColor: '#C21E56', height: '16px', width: '16px' }}
//           />
//         </div>
//       </div>

//       {/* Veg Price */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Veg Plate Price</h3>
//         <div style={{ padding: '0 8px' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
//             <span style={styles.rangeValue}>{vegPlatePrice.min} - {vegPlatePrice.max}</span>
//           </div>
//           <InputRange
//             formatLabel={() => ``}
//             minValue={0}
//             step={100}
//             maxValue={2000}
//             value={vegPlatePrice}
//             onChange={handleVegPlatePriceChange}
//             trackStyle={{ backgroundColor: '#E5E7EB', height: '6px', borderRadius: '3px' }}
//             activeTrackStyle={{ backgroundColor: '#10B981', height: '6px', borderRadius: '3px' }}
//             thumbStyle={{ backgroundColor: '#10B981', borderColor: '#10B981', height: '16px', width: '16px' }}
//           />
//         </div>
//       </div>

//       {/* Non-Veg Price */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Non-Veg Plate Price</h3>
//         <div style={{ padding: '0 8px' }}>
//           <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '8px' }}>
//             <span style={styles.rangeValue}>{nonVegPlatePrice.min} - {nonVegPlatePrice.max}</span>
//           </div>
//           <InputRange
//             formatLabel={() => ``}
//             minValue={0}
//             step={100}
//             maxValue={2000}
//             value={nonVegPlatePrice}
//             onChange={handleNonVegPlatePriceChange}
//             trackStyle={{ backgroundColor: '#E5E7EB', height: '6px', borderRadius: '3px' }}
//             activeTrackStyle={{ backgroundColor: '#EF4444', height: '6px', borderRadius: '3px' }}
//             thumbStyle={{ backgroundColor: '#EF4444', borderColor: '#EF4444', height: '16px', width: '16px' }}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

// import { useState, useEffect } from "react";
// import Slider from "rc-slider";
// import "rc-slider/assets/index.css";

// import axios from "axios";
// import SearchBox from "../sidebar/SearchBox";
// import LocalityFilter from "../sidebar/LocalityFilter";

// const { Range } = Slider;

// const Sidebar = ({
//   onFilterChange,
//   searchParams = {},
//   allCategories = [],
//   handleCategoryDropDownChange,
//   sidebarRegions,
//   setSidebarRegions,
//   api,
// }) => {
//   const [capacity, setCapacity] = useState(
//     searchParams.venue_rate || { min: 100, max: 1800 }
//   );
//   const [vegPlatePrice, setVegPlatePrice] = useState(
//     searchParams.veg_package_price || { min: 100, max: 1800 }
//   );
//   const [nonVegPlatePrice, setNonVegPlatePrice] = useState(
//     searchParams.non_veg_package_price || { min: 100, max: 1800 }
//   );

//   const [isCategoryOpen, setIsCategoryOpen] = useState(false);
//   const [hoveredCategory, setHoveredCategory] = useState(null);
//   const [selectedLocalities, setSelectedLocalities] = useState([]);

//   useEffect(() => {
//     if (searchParams.city_name) {
//       fetchCityIdByName(searchParams.city_name);
//     }
//   }, [searchParams.city_name]);

//   const fetchCityIdByName = async (cityName) => {
//     try {
//       const res = await axios.get(`${api}/api/city/get-cities`);
//       const cities = res.data.results;

//       const matchedCity = cities.find(
//         (city) => city.city_name.toLowerCase() === cityName.toLowerCase()
//       );

//       if (matchedCity) {
//         fetchRegions(matchedCity.city_id);
//       }
//     } catch (error) {
//       console.error("Failed to fetch city ID by name", error);
//     }
//   };

//   const fetchRegions = async (city_id) => {
//     if (city_id !== undefined && city_id !== "") {
//       try {
//         const response = await axios.get(
//           `${api}/api/region/get-regions-by-city-id/${city_id}`
//         );

//         if (response.data.success) {
//           const regions = response.data.results;
//           setSidebarRegions(regions);
//         }
//       } catch (error) {
//         console.error("Failed to fetch regions", error);
//         setSidebarRegions([]);
//       }
//     }
//   };

//   const handleSelectLocality = (name) => {
//     const updated = selectedLocalities.includes(name)
//       ? selectedLocalities.filter((item) => item !== name)
//       : [...selectedLocalities, name];

//     setSelectedLocalities(updated);
//     onFilterChange(updated.join(","), "region_name");
//   };

//   // 🔥 Updated RC Slider handlers
//   const handleOnChange = (arr) => {
//     const value = { min: arr[0], max: arr[1] };
//     setCapacity(value);
//     onFilterChange(value, "venue_rate");
//   };

//   const handleVegPlatePriceChange = (arr) => {
//     const value = { min: arr[0], max: arr[1] };
//     setVegPlatePrice(value);
//     onFilterChange(value, "veg_package_price");
//   };

//   const handleNonVegPlatePriceChange = (arr) => {
//     const value = { min: arr[0], max: arr[1] };
//     setNonVegPlatePrice(value);
//     onFilterChange(value, "non_veg_package_price");
//   };

//   const renderSelectedCategory = () => {
//     if (
//       !searchParams.venue_categories ||
//       searchParams.venue_categories.length === 0
//     ) {
//       return <span style={styles.placeholderText}>Select Categories</span>;
//     }
//     return searchParams.venue_categories.map((category, index) => (
//       <span key={index} style={styles.categoryChip}>
//         {category}
//         <span
//           onClick={(e) => {
//             e.stopPropagation();
//             handleCategoryDropDownChange({ category_name: category });
//           }}
//           style={styles.closeIcon}
//         >
//           ×
//         </span>
//       </span>
//     ));
//   };

//   const styles = {
//     container: {
//       width: "100%",
//       maxWidth: "384px",
//       backgroundColor: "#ffffff",
//       borderRadius: "8px",
//       boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
//       padding: "24px",
//       display: "flex",
//       flexDirection: "column",
//       gap: "32px",
//     },
//     section: {
//       display: "flex",
//       flexDirection: "column",
//       gap: "16px",
//     },
//     heading: {
//       fontSize: "18px",
//       fontWeight: "600",
//       color: "#111827",
//       margin: "0",
//     },
//     dropdownButton: {
//       width: "100%",
//       display: "flex",
//       alignItems: "center",
//       justifyContent: "space-between",
//       backgroundColor: "#ffffff",
//       border: "1px solid #d1d5db",
//       borderRadius: "8px",
//       padding: "12px 16px",
//       cursor: "pointer",
//     },
//     categoryChip: {
//       display: "inline-flex",
//       alignItems: "center",
//       padding: "4px 12px",
//       marginRight: "8px",
//       marginBottom: "8px",
//       borderRadius: "9999px",
//       fontSize: "12px",
//       fontWeight: "500",
//       backgroundColor: "rgba(194, 30, 86, 0.1)",
//       color: "#C21E56",
//     },
//     dropdownMenu: {
//       position: "absolute",
//       zIndex: "10",
//       marginTop: "4px",
//       width: "100%",
//       backgroundColor: "#ffffff",
//       boxShadow:
//         "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
//       borderRadius: "6px",
//       padding: "4px 0",
//       maxHeight: "240px",
//       overflow: "auto",
//     },
//     dropdownItem: (selected, hovered) => ({
//       padding: "8px 16px",
//       cursor: "pointer",
//       fontSize: "14px",
//       color: selected ? "#C21E56" : "#111827",
//       backgroundColor: selected
//         ? "rgba(194, 30, 86, 0.1)"
//         : hovered
//         ? "rgba(194, 30, 86, 0.05)"
//         : "#ffffff",
//     }),
//     rangeValue: {
//       fontSize: "14px",
//       fontWeight: "500",
//       color: "#6b7280",
//     },
//     placeholderText: {
//       color: "#9ca3af",
//       fontSize: "14px",
//     },
//     closeIcon: {
//       width: "12px",
//       height: "12px",
//       color: "#C21E56",
//       marginLeft: "4px",
//       cursor: "pointer",
//     },
//   };

//   return (
//     <div style={styles.container}>
//       {/* Search */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Search by Clinic Name</h3>
//         <SearchBox
//           onFilterChange={onFilterChange}
//           name="venue_name"
//           placeholder="e.g. Vivanta by Taj"
//         />
//       </div>

//       {/* Category Dropdown */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Categories</h3>
//         <div style={{ position: "relative" }}>
//           <button
//             onClick={() => setIsCategoryOpen(!isCategoryOpen)}
//             style={styles.dropdownButton}
//           >
//             <div
//               style={{
//                 display: "flex",
//                 flexWrap: "wrap",
//                 alignItems: "center",
//               }}
//             >
//               {renderSelectedCategory()}
//             </div>
//           </button>

//           {isCategoryOpen && (
//             <div style={styles.dropdownMenu}>
//               {allCategories.map((category, index) => {
//                 const isSelected = searchParams.venue_categories?.includes(
//                   category.category_name
//                 );
//                 return (
//                   <div
//                     key={index}
//                     style={styles.dropdownItem(
//                       isSelected,
//                       hoveredCategory === index
//                     )}
//                     onMouseEnter={() => setHoveredCategory(index)}
//                     onMouseLeave={() => setHoveredCategory(null)}
//                     onClick={() => handleCategoryDropDownChange(category)}
//                   >
//                     {category.category_name}
//                   </div>
//                 );
//               })}
//             </div>
//           )}
//         </div>
//       </div>

//       {/* Locality Filter */}
//       <LocalityFilter
//         localities={sidebarRegions}
//         selectedLocalities={selectedLocalities}
//         onSelect={handleSelectLocality}
//         onClear={() => {
//           setSelectedLocalities([]);
//           onFilterChange("", "region_name");
//         }}
//         onSearch={(text) => console.log("Searching:", text)}
//       />

//       {/* Rental Cost */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Rental Cost</h3>
//         <div style={{ padding: "0 8px" }}>
//           <span style={styles.rangeValue}>
//             {capacity.min} - {capacity.max}
//           </span>

//           <Range
//             min={0}
//             max={2000}
//             step={100}
//             value={[capacity.min, capacity.max]}
//             onChange={handleOnChange}
//             allowCross={false}
//             trackStyle={[{ backgroundColor: "#C21E56", height: 6 }]}
//             railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
//             handleStyle={[
//               {
//                 backgroundColor: "#C21E56",
//                 borderColor: "#C21E56",
//                 height: 16,
//                 width: 16,
//               },
//               {
//                 backgroundColor: "#C21E56",
//                 borderColor: "#C21E56",
//                 height: 16,
//                 width: 16,
//               },
//             ]}
//           />
//         </div>
//       </div>

//       {/* Veg Plate Price */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Veg Plate Price</h3>
//         <div style={{ padding: "0 8px" }}>
//           <span style={styles.rangeValue}>
//             {vegPlatePrice.min} - {vegPlatePrice.max}
//           </span>

//           <Range
//             min={0}
//             max={2000}
//             step={100}
//             value={[vegPlatePrice.min, vegPlatePrice.max]}
//             onChange={handleVegPlatePriceChange}
//             allowCross={false}
//             trackStyle={[{ backgroundColor: "#10B981", height: 6 }]}
//             railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
//             handleStyle={[
//               {
//                 backgroundColor: "#10B981",
//                 borderColor: "#10B981",
//                 height: 16,
//                 width: 16,
//               },
//               {
//                 backgroundColor: "#10B981",
//                 borderColor: "#10B981",
//                 height: 16,
//                 width: 16,
//               },
//             ]}
//           />
//         </div>
//       </div>

//       {/* Non-Veg Plate Price */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Non-Veg Plate Price</h3>
//         <div style={{ padding: "0 8px" }}>
//           <span style={styles.rangeValue}>
//             {nonVegPlatePrice.min} - {nonVegPlatePrice.max}
//           </span>

//           <Range
//             min={0}
//             max={2000}
//             step={100}
//             value={[nonVegPlatePrice.min, nonVegPlatePrice.max]}
//             onChange={handleNonVegPlatePriceChange}
//             allowCross={false}
//             trackStyle={[{ backgroundColor: "#EF4444", height: 6 }]}
//             railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
//             handleStyle={[
//               {
//                 backgroundColor: "#EF4444",
//                 borderColor: "#EF4444",
//                 height: 16,
//                 width: 16,
//               },
//               {
//                 backgroundColor: "#EF4444",
//                 borderColor: "#EF4444",
//                 height: 16,
//                 width: 16,
//               },
//             ]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

import { useState, useEffect } from "react";
import Slider from "rc-slider";
import * as RcSliderModule from "rc-slider";
import "rc-slider/assets/index.css";

import axios from "axios";
import SearchBox from "../sidebar/SearchBox";
import LocalityFilter from "../sidebar/LocalityFilter";

const Sidebar = ({
  onFilterChange,
  searchParams = {},
  allCategories = [],
  handleCategoryDropDownChange,
  sidebarRegions,
  setSidebarRegions,
  api,
}) => {
  const [capacity, setCapacity] = useState(
    searchParams.venue_rate || { min: 100, max: 1800 }
  );
  const [vegPlatePrice, setVegPlatePrice] = useState(
    searchParams.veg_package_price || { min: 100, max: 1800 }
  );
  const [nonVegPlatePrice, setNonVegPlatePrice] = useState(
    searchParams.non_veg_package_price || { min: 100, max: 1800 }
  );

  const [isCategoryOpen, setIsCategoryOpen] = useState(false);
  const [hoveredCategory, setHoveredCategory] = useState(null);
  const [selectedLocalities, setSelectedLocalities] = useState([]);

  useEffect(() => {
    if (searchParams.city_name) {
      fetchCityIdByName(searchParams.city_name);
    }
  }, [searchParams.city_name]);

  const fetchCityIdByName = async (cityName) => {
    try {
      const res = await axios.get(`${api}/api/city/get-cities`);
      const cities = res.data.results;

      const matchedCity = cities.find(
        (city) => city.city_name.toLowerCase() === cityName.toLowerCase()
      );

      if (matchedCity) {
        fetchRegions(matchedCity.city_id);
      }
    } catch (error) {
      console.error("Failed to fetch city ID by name", error);
    }
  };

  const fetchRegions = async (city_id) => {
    if (city_id !== undefined && city_id !== "") {
      try {
        const response = await axios.get(
          `${api}/api/region/get-regions-by-city-id/${city_id}`
        );

        if (response.data.success) {
          const regions = response.data.results;
          setSidebarRegions(regions);
        }
      } catch (error) {
        console.error("Failed to fetch regions", error);
        setSidebarRegions([]);
      }
    }
  };

  const handleSelectLocality = (name) => {
    const updated = selectedLocalities.includes(name)
      ? selectedLocalities.filter((item) => item !== name)
      : [...selectedLocalities, name];

    setSelectedLocalities(updated);
    onFilterChange(updated.join(","), "region_name");
  };

  // SLIDER HANDLERS
  const handleOnChange = (arr) => {
    const value = { min: arr[0], max: arr[1] };
    setCapacity(value);
    onFilterChange(value, "venue_rate");
  };

  const handleVegPlatePriceChange = (arr) => {
    const value = { min: arr[0], max: arr[1] };
    setVegPlatePrice(value);
    onFilterChange(value, "veg_package_price");
  };

  const handleNonVegPlatePriceChange = (arr) => {
    const value = { min: arr[0], max: arr[1] };
    setNonVegPlatePrice(value);
    onFilterChange(value, "non_veg_package_price");
  };

  const renderSelectedCategory = () => {
    if (
      !searchParams.venue_categories ||
      searchParams.venue_categories.length === 0
    ) {
      return <span style={styles.placeholderText}>Select Categories</span>;
    }
    return searchParams.venue_categories.map((category, index) => (
      <span key={index} style={styles.categoryChip}>
        {category}
        <span
          onClick={(e) => {
            e.stopPropagation();
            handleCategoryDropDownChange({ category_name: category });
          }}
          style={styles.closeIcon}
        >
          ×
        </span>
      </span>
    ));
  };

  const styles = {
    container: {
      width: "100%",
      maxWidth: "384px",
      backgroundColor: "#ffffff",
      borderRadius: "8px",
      boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
      padding: "24px",
      display: "flex",
      flexDirection: "column",
      gap: "32px",
    },
    section: {
      display: "flex",
      flexDirection: "column",
      gap: "16px",
    },
    heading: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#111827",
      margin: "0",
    },
    dropdownButton: {
      width: "100%",
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      backgroundColor: "#ffffff",
      border: "1px solid #d1d5db",
      borderRadius: "8px",
      padding: "12px 16px",
      cursor: "pointer",
    },
    categoryChip: {
      display: "inline-flex",
      alignItems: "center",
      padding: "4px 12px",
      marginRight: "8px",
      marginBottom: "8px",
      borderRadius: "9999px",
      fontSize: "12px",
      fontWeight: "500",
      backgroundColor: "rgba(194, 30, 86, 0.1)",
      color: "#C21E56",
    },
    dropdownMenu: {
      position: "absolute",
      zIndex: "10",
      marginTop: "4px",
      width: "100%",
      backgroundColor: "#ffffff",
      boxShadow:
        "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
      borderRadius: "6px",
      padding: "4px 0",
      maxHeight: "240px",
      overflow: "auto",
    },
    dropdownItem: (selected, hovered) => ({
      padding: "8px 16px",
      cursor: "pointer",
      fontSize: "14px",
      color: selected ? "#C21E56" : "#111827",
      backgroundColor: selected
        ? "rgba(194, 30, 86, 0.1)"
        : hovered
        ? "rgba(194, 30, 86, 0.05)"
        : "#ffffff",
    }),
    rangeValue: {
      fontSize: "14px",
      fontWeight: "500",
      color: "#6b7280",
    },
    placeholderText: {
      color: "#9ca3af",
      fontSize: "14px",
    },
    closeIcon: {
      width: "12px",
      height: "12px",
      color: "#C21E56",
      marginLeft: "4px",
      cursor: "pointer",
    },
  };

  return (
    <div style={styles.container}>
      {/* Search */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Search by Clinic Name</h3>
        <SearchBox
          onFilterChange={onFilterChange}
          name="venue_name"
          placeholder="e.g. Vivanta by Taj"
        />
      </div>

      {/* Category Dropdown */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Categories</h3>
        <div style={{ position: "relative" }}>
          <button
            onClick={() => setIsCategoryOpen(!isCategoryOpen)}
            style={styles.dropdownButton}
          >
            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
              }}
            >
              {renderSelectedCategory()}
            </div>
          </button>

          {isCategoryOpen && (
            <div style={styles.dropdownMenu}>
              {allCategories.map((category, index) => {
                const isSelected = searchParams.venue_categories?.includes(
                  category.category_name
                );
                return (
                  <div
                    key={index}
                    style={styles.dropdownItem(
                      isSelected,
                      hoveredCategory === index
                    )}
                    onMouseEnter={() => setHoveredCategory(index)}
                    onMouseLeave={() => setHoveredCategory(null)}
                    onClick={() => handleCategoryDropDownChange(category)}
                  >
                    {category.category_name}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Locality Filter */}
      <LocalityFilter
        localities={sidebarRegions}
        selectedLocalities={selectedLocalities}
        onSelect={handleSelectLocality}
        onClear={() => {
          setSelectedLocalities([]);
          onFilterChange("", "region_name");
        }}
        onSearch={(text) => console.log("Searching:", text)}
      />

      {/* Rental Cost */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Rental Cost</h3>
        <div style={{ padding: "0 8px" }}>
          <span style={styles.rangeValue}>
            {capacity.min} - {capacity.max}
          </span>

          {(() => {
            const Range = RcSliderModule.Range || Slider?.Range || null;
            return Range ? (
              <Range
                min={0}
                max={2000}
                step={100}
                value={[capacity.min, capacity.max]}
                onChange={handleOnChange}
                allowCross={false}
                trackStyle={[{ backgroundColor: "#C21E56", height: 6 }]}
                railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
                handleStyle={[
                  {
                    backgroundColor: "#C21E56",
                    borderColor: "#C21E56",
                    height: 16,
                    width: 16,
                  },
                  {
                    backgroundColor: "#C21E56",
                    borderColor: "#C21E56",
                    height: 16,
                    width: 16,
                  },
                ]}
              />
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="number"
                  min={0}
                  max={2000}
                  step={100}
                  value={capacity.min}
                  onChange={(e) =>
                    handleOnChange([Number(e.target.value), capacity.max])
                  }
                  style={{ width: "50%" }}
                />
                <input
                  type="number"
                  min={0}
                  max={2000}
                  step={100}
                  value={capacity.max}
                  onChange={(e) =>
                    handleOnChange([capacity.min, Number(e.target.value)])
                  }
                  style={{ width: "50%" }}
                />
              </div>
            );
          })()}
        </div>
      </div>

      {/* Veg Plate Price */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Veg Plate Price</h3>
        <div style={{ padding: "0 8px" }}>
          <span style={styles.rangeValue}>
            {vegPlatePrice.min} - {vegPlatePrice.max}
          </span>

          {(() => {
            const Range = RcSliderModule.Range || Slider?.Range || null;
            return Range ? (
              <Range
                min={0}
                max={2000}
                step={100}
                value={[vegPlatePrice.min, vegPlatePrice.max]}
                onChange={handleVegPlatePriceChange}
                allowCross={false}
                trackStyle={[{ backgroundColor: "#10B981", height: 6 }]}
                railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
                handleStyle={[
                  {
                    backgroundColor: "#10B981",
                    borderColor: "#10B981",
                    height: 16,
                    width: 16,
                  },
                  {
                    backgroundColor: "#10B981",
                    borderColor: "#10B981",
                    height: 16,
                    width: 16,
                  },
                ]}
              />
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="number"
                  min={0}
                  max={2000}
                  step={100}
                  value={vegPlatePrice.min}
                  onChange={(e) =>
                    handleVegPlatePriceChange([
                      Number(e.target.value),
                      vegPlatePrice.max,
                    ])
                  }
                  style={{ width: "50%" }}
                />
                <input
                  type="number"
                  min={0}
                  max={2000}
                  step={100}
                  value={vegPlatePrice.max}
                  onChange={(e) =>
                    handleVegPlatePriceChange([
                      vegPlatePrice.min,
                      Number(e.target.value),
                    ])
                  }
                  style={{ width: "50%" }}
                />
              </div>
            );
          })()}
        </div>
      </div>

      {/* Non-Veg Plate Price */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Non-Veg Plate Price</h3>
        <div style={{ padding: "0 8px" }}>
          <span style={styles.rangeValue}>
            {nonVegPlatePrice.min} - {nonVegPlatePrice.max}
          </span>

          {(() => {
            const Range = RcSliderModule.Range || Slider?.Range || null;
            return Range ? (
              <Range
                min={0}
                max={2000}
                step={100}
                value={[nonVegPlatePrice.min, nonVegPlatePrice.max]}
                onChange={handleNonVegPlatePriceChange}
                allowCross={false}
                trackStyle={[{ backgroundColor: "#EF4444", height: 6 }]}
                railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
                handleStyle={[
                  {
                    backgroundColor: "#EF4444",
                    borderColor: "#EF4444",
                    height: 16,
                    width: 16,
                  },
                  {
                    backgroundColor: "#EF4444",
                    borderColor: "#EF4444",
                    height: 16,
                    width: 16,
                  },
                ]}
              />
            ) : (
              <div style={{ display: "flex", gap: 8 }}>
                <input
                  type="number"
                  min={0}
                  max={2000}
                  step={100}
                  value={nonVegPlatePrice.min}
                  onChange={(e) =>
                    handleNonVegPlatePriceChange([
                      Number(e.target.value),
                      nonVegPlatePrice.max,
                    ])
                  }
                  style={{ width: "50%" }}
                />
                <input
                  type="number"
                  min={0}
                  max={2000}
                  step={100}
                  value={nonVegPlatePrice.max}
                  onChange={(e) =>
                    handleNonVegPlatePriceChange([
                      nonVegPlatePrice.min,
                      Number(e.target.value),
                    ])
                  }
                  style={{ width: "50%" }}
                />
              </div>
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
