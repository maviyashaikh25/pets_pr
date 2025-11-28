// import { useState } from "react"
// import InputRange from "react-input-range"
// import SearchBox from "../sidebar/SearchBox"
// import LocalityFilter from "../sidebar/LocalityFilter"

// const Sidebar = ({ onFilterChange, searchParams = {}, services = [], handleServiceDropDownChange, sidebarRegions }) => {
//   const [rate, setRate] = useState(searchParams.vendor_rate || { min: 1000, max: 90000 })
//   const [isServiceOpen, setIsServiceOpen] = useState(false)
//   const [hoveredService, setHoveredService] = useState(null)
//   const [selectedLocalities, setSelectedLocalities] = useState([])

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
//     serviceChip: {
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
//       boxShadow: "0 4px 6px -1px rgba(0,0,0,0.1), 0 2px 4px -1px rgba(0,0,0,0.06)",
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
//       backgroundColor: selected ? "rgba(194, 30, 86, 0.1)" : hovered ? "rgba(194, 30, 86, 0.05)" : "#ffffff",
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
//   }

//   const handleSelectLocality = (name) => {
//     const updated = selectedLocalities.includes(name)
//       ? selectedLocalities.filter((item) => item !== name)
//       : [...selectedLocalities, name]
//     setSelectedLocalities(updated)
//     onFilterChange(updated.join(","), "region_name")
//   }

//   const handleOnChange = (value) => {
//     setRate(value)
//     onFilterChange(value, "vendor_rate")
//   }

//   const renderSelectedServices = () => {
//     if (!searchParams.vendor_services || searchParams.vendor_services.length === 0) {
//       return <span style={styles.placeholderText}>Select Services</span>
//     }
//     return searchParams.vendor_services.map((service, index) => (
//       <span key={index} style={styles.serviceChip}>
//         {service}
//         <span
//           onClick={(e) => {
//             e.stopPropagation()
//             handleServiceDropDownChange({ service_name: service })
//           }}
//           style={styles.closeIcon}
//         >
//           ×
//         </span>
//       </span>
//     ))
//   }

//   return (
//     <div style={styles.container}>
//       {/* Search */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Search by Service Name</h3>
//         <SearchBox onFilterChange={onFilterChange} name="vendor_name" placeholder="e.g. DJ Cretex" />
//       </div>

//       {/* Services Dropdown */}
//       {/* <div style={styles.section}>
//         <h3 style={styles.heading}>Services</h3>
//         <div style={{ position: "relative" }}>
//           <button onClick={() => setIsServiceOpen(!isServiceOpen)} style={styles.dropdownButton}>
//             <div style={{ display: "flex", flexWrap: "wrap", alignItems: "center" }}>{renderSelectedServices()}</div>
//             <svg
//               style={{
//                 width: "20px",
//                 height: "20px",
//                 color: "#6b7280",
//                 transform: isServiceOpen ? "rotate(180deg)" : "rotate(0deg)",
//                 transition: "transform 0.2s ease",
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
//           {isServiceOpen && (
//             <div style={styles.dropdownMenu}>
//               {services.map((service, index) => {
//                 const isSelected = searchParams.vendor_services?.includes(service.service_name)
//                 return (
//                   <div
//                     key={index}
//                     style={styles.dropdownItem(isSelected, hoveredService === index)}
//                     onMouseEnter={() => setHoveredService(index)}
//                     onMouseLeave={() => setHoveredService(null)}
//                     onClick={() => handleServiceDropDownChange(service)}
//                   >
//                     {service.service_name}
//                   </div>
//                 )
//               })}
//             </div>
//           )}
//         </div>
//       </div> */}

//       {/* Locality Search */}
//       <LocalityFilter
//         localities={sidebarRegions}
//         selectedLocalities={selectedLocalities}
//         onSelect={handleSelectLocality}
//         onClear={() => {
//           setSelectedLocalities([])
//           onFilterChange("", "region_name")
//         }}
//         onSearch={(text) => console.log("Searching:", text)}
//       />

//       {/* Price Range */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Price Range</h3>
//         <div style={{ padding: "0 8px" }}>
//           <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "8px" }}>
//             <span style={styles.rangeValue}>
//               ₹{rate.min} - ₹{rate.max}
//             </span>
//           </div>
//           <InputRange
//             formatLabel={() => ``}
//             minValue={1000}
//             step={1000}
//             maxValue={100000}
//             value={rate}
//             onChange={handleOnChange}
//             trackStyle={{ backgroundColor: "#E5E7EB", height: "6px", borderRadius: "3px" }}
//             activeTrackStyle={{ backgroundColor: "#C21E56", height: "6px", borderRadius: "3px" }}
//             thumbStyle={{ backgroundColor: "#C21E56", borderColor: "#C21E56", height: "16px", width: "16px" }}
//           />
//         </div>
//       </div>
//     </div>
//   )
// }

// export default Sidebar

// import { useState } from "react";
// import Slider, { Range } from "rc-slider";
// import "rc-slider/assets/index.css";

// import SearchBox from "../sidebar/SearchBox";
// import LocalityFilter from "../sidebar/LocalityFilter";

// const Sidebar = ({
//   onFilterChange,
//   searchParams = {},
//   services = [],
//   handleServiceDropDownChange,
//   sidebarRegions,
// }) => {
//   const [rate, setRate] = useState({
//     min: searchParams.vendor_rate?.min || 1000,
//     max: searchParams.vendor_rate?.max || 90000,
//   });

//   const [isServiceOpen, setIsServiceOpen] = useState(false);
//   const [hoveredService, setHoveredService] = useState(null);
//   const [selectedLocalities, setSelectedLocalities] = useState([]);

//   // RC-Slider Range
//   // const { Range } = Slider;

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
//     section: { display: "flex", flexDirection: "column", gap: "16px" },
//     heading: {
//       fontSize: "18px",
//       fontWeight: "600",
//       color: "#111827",
//       margin: "0",
//     },
//     rangeValue: { fontSize: "14px", fontWeight: "500", color: "#6b7280" },
//   };

//   const handleSelectLocality = (name) => {
//     const updated = selectedLocalities.includes(name)
//       ? selectedLocalities.filter((item) => item !== name)
//       : [...selectedLocalities, name];

//     setSelectedLocalities(updated);
//     onFilterChange(updated.join(","), "region_name");
//   };

//   // RC Slider Change
//   const handleRangeChange = (arr) => {
//     const updated = { min: arr[0], max: arr[1] };
//     setRate(updated);
//     onFilterChange(updated, "vendor_rate");
//   };

//   return (
//     <div style={styles.container}>
//       {/* Search */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Search by Service Name</h3>
//         <SearchBox
//           onFilterChange={onFilterChange}
//           name="vendor_name"
//           placeholder="e.g. DJ Cretex"
//         />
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
//       />

//       {/* Price Range (RC-Slider) */}
//       <div style={styles.section}>
//         <h3 style={styles.heading}>Price Range</h3>

//         <div style={{ padding: "0 8px" }}>
//           <div
//             style={{
//               display: "flex",
//               justifyContent: "space-between",
//               marginBottom: "8px",
//             }}
//           >
//             <span style={styles.rangeValue}>
//               ₹{rate.min} - ₹{rate.max}
//             </span>
//           </div>

//           <Range
//             min={1000}
//             max={100000}
//             step={1000}
//             allowCross={false}
//             value={[rate.min, rate.max]}
//             onChange={handleRangeChange}
//             trackStyle={[{ backgroundColor: "#E5E7EB", height: 6 }]}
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
//             railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
//             activeTrackStyle={[{ backgroundColor: "#C21E56", height: 6 }]}
//           />
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Sidebar;

import { useState } from "react";
import Slider from "rc-slider";
import * as RcSliderModule from "rc-slider";
import "rc-slider/assets/index.css";

import SearchBox from "../sidebar/SearchBox";
import LocalityFilter from "../sidebar/LocalityFilter";

const Sidebar = ({
  onFilterChange,
  searchParams = {},
  services = [],
  handleServiceDropDownChange,
  sidebarRegions,
}) => {
  const [rate, setRate] = useState({
    min: searchParams.vendor_rate?.min || 1000,
    max: searchParams.vendor_rate?.max || 90000,
  });

  const [isServiceOpen, setIsServiceOpen] = useState(false);
  const [hoveredService, setHoveredService] = useState(null);
  const [selectedLocalities, setSelectedLocalities] = useState([]);

  // Debugging: ensure components exist
  if (process.env.NODE_ENV === "development") {
    console.log(
      "[Sidebar] deps -> SearchBox:",
      !!SearchBox,
      "LocalityFilter:",
      !!LocalityFilter,
      "Slider.Range:",
      !!(RcSliderModule?.Range || Slider?.Range)
    );
  }

  // Safe fallback components (development only) to avoid runtime crash
  const SafeSearchBox =
    SearchBox ||
    (({ onFilterChange, name, placeholder }) => (
      <div className="single-field relative d-flex items-center py-10">
        <input
          className="pl-50 border-light text-dark-1 h-50 rounded-8"
          type="text"
          placeholder={placeholder}
          onChange={(e) =>
            onFilterChange && onFilterChange(e.target.value, name)
          }
        />
      </div>
    ));

  const SafeLocalityFilter =
    LocalityFilter ||
    (({ localities, selectedLocalities, onSelect }) => (
      <div>
        {/* Fallback simple list if LocalityFilter is missing */}
        {localities?.slice(0, 5).map((loc) => (
          <div key={loc.name}>
            <label>
              <input
                type="checkbox"
                checked={selectedLocalities.includes(loc.name)}
                onChange={() => onSelect(loc.name)}
              />{" "}
              {loc.name}
            </label>
          </div>
        ))}
      </div>
    ));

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
    section: { display: "flex", flexDirection: "column", gap: "16px" },
    heading: {
      fontSize: "18px",
      fontWeight: "600",
      color: "#111827",
      margin: "0",
    },
    rangeValue: { fontSize: "14px", fontWeight: "500", color: "#6b7280" },
  };

  const handleSelectLocality = (name) => {
    const updated = selectedLocalities.includes(name)
      ? selectedLocalities.filter((item) => item !== name)
      : [...selectedLocalities, name];

    setSelectedLocalities(updated);
    onFilterChange(updated.join(","), "region_name");
  };

  // RC Slider Change
  const handleRangeChange = (arr) => {
    const updated = { min: arr[0], max: arr[1] };
    setRate(updated);
    onFilterChange(updated, "vendor_rate");
  };

  return (
    <div style={styles.container}>
      {/* Search */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Search by Service Name</h3>
        <SafeSearchBox
          onFilterChange={onFilterChange}
          name="vendor_name"
          placeholder="e.g. DJ Cretex"
        />
      </div>

      {/* Locality Filter */}
      <SafeLocalityFilter
        localities={sidebarRegions}
        selectedLocalities={selectedLocalities}
        onSelect={handleSelectLocality}
        onClear={() => {
          setSelectedLocalities([]);
          onFilterChange("", "region_name");
        }}
      />

      {/* Price Range (Slider.Range) */}
      <div style={styles.section}>
        <h3 style={styles.heading}>Price Range</h3>

        <div style={{ padding: "0 8px" }}>
          <div
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span style={styles.rangeValue}>
              ₹{rate.min} - ₹{rate.max}
            </span>
          </div>

          {(() => {
            const Range = RcSliderModule.Range || Slider?.Range || null;
            if (!Range) {
              return (
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="number"
                    min={1000}
                    max={100000}
                    step={1000}
                    value={rate.min}
                    onChange={(e) =>
                      handleRangeChange([Number(e.target.value), rate.max])
                    }
                    style={{ width: "50%" }}
                  />
                  <input
                    type="number"
                    min={1000}
                    max={100000}
                    step={1000}
                    value={rate.max}
                    onChange={(e) =>
                      handleRangeChange([rate.min, Number(e.target.value)])
                    }
                    style={{ width: "50%" }}
                  />
                </div>
              );
            }
            return (
              <Range
                min={1000}
                max={100000}
                step={1000}
                allowCross={false}
                value={[rate.min, rate.max]}
                onChange={handleRangeChange}
                railStyle={{ backgroundColor: "#E5E7EB", height: 6 }}
                trackStyle={[{ backgroundColor: "#C21E56", height: 6 }]}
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
            );
          })()}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
