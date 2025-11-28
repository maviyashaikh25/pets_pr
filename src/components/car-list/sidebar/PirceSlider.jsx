// import { useState } from "react";
// import InputRange from "react-input-range";

// const PirceSlider = () => {
//   const [price, setPrice] = useState({
//     value: { min: 0, max: 500 },
//   });

//   const handleOnChange = (value) => {
//     setPrice({ value });
//   };

//   return (
//     <div className="js-price-rangeSlider">
//       <div className="text-14 fw-500"></div>

//       <div className="d-flex justify-between mb-20">
//         <div className="text-15 text-dark-1">
//           <span className="js-lower mx-1">${price.value.min}</span>-
//           <span className="js-upper mx-1">${price.value.max}</span>
//         </div>
//       </div>

//       <div className="px-5">
//         <InputRange
//           formatLabel={(value) => ``}
//           minValue={0}
//           maxValue={2000}
//           value={price.value}
//           onChange={(value) => handleOnChange(value)}
//         />
//       </div>
//     </div>
//   );
// };

// export default PirceSlider;

import { useState } from "react";
import Slider from "rc-slider";
import * as RcSliderModule from "rc-slider";
import "rc-slider/assets/index.css";

const PirceSlider = () => {
  const [price, setPrice] = useState({
    value: { min: 0, max: 500 },
  });

  // rc-slider Range onChange provides an array [min, max]
  // convert it to your original object shape and update state
  const handleOnChange = (arr) => {
    setPrice({ value: { min: arr[0], max: arr[1] } });
  };

  // rc-slider may not export { Range } as a named export in the build Vite uses.
  // Access Range from the default export instead.
  const Range = RcSliderModule.Range || Slider?.Range || null;

  return (
    <div className="js-price-rangeSlider">
      <div className="text-14 fw-500"></div>

      <div className="d-flex justify-between mb-20">
        <div className="text-15 text-dark-1">
          <span className="js-lower mx-1">${price.value.min}</span>-
          <span className="js-upper mx-1">${price.value.max}</span>
        </div>
      </div>

      <div className="px-5">
        {Range ? (
          <Range
          min={0}
          max={2000}
          value={[price.value.min, price.value.max]}
          onChange={handleOnChange}
          allowCross={false}
          />
        ) : (
          <div style={{ display: "flex", gap: 8 }}>
            <input
              type="number"
              min={0}
              max={2000}
              step={100}
              value={price.value.min}
              onChange={(e) => handleOnChange([Number(e.target.value), price.value.max])}
              style={{ width: "50%" }}
            />
            <input
              type="number"
              min={0}
              max={2000}
              step={100}
              value={price.value.max}
              onChange={(e) => handleOnChange([price.value.min, Number(e.target.value)])}
              style={{ width: "50%" }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default PirceSlider;
