import React, { useState } from "react";
import "./../styles/App.css";
import "bootstrap/dist/css/bootstrap.min.css";

// Complete states data
const states = [
  {
    name: "Madhya Pradesh",
    description:
      "Madhya Pradesh, a large state in central India, retains landmarks from eras throughout Indian history.",
    city: [
      {
        name: "Indore",
        description:
          "Indore is a city in west-central India. It’s known for the 7-story Rajwada Palace and the Lal Baag Palace, which date back to Indore’s 19th-century Holkar dynasty.",
        landmarks: [
          {
            name: "Mhow",
            description:
              "Dr. Ambedkar Nagar, commonly known as Mhow, is a cantonment in the Indore district in Madhya Pradesh state of India. It is located 23 kilometres south-west of Indore city, towards Mumbai on the old Mumbai-Agra Road.",
          },
          {
            name: "Dewas",
            description:
              "Dewas is a city in the Malwa region of the Indian state of Madhya Pradesh. The municipality was formerly the seat of two princely states during the British Raj, Dewas Junior state and Dewas Senior state, ruled by the Puar clan of Maratha.",
          },
        ],
      },
      {
        name: "Bhopal",
        description:
          "Bhopal is a city in the central Indian state of Madhya Pradesh. It's one of India’s greenest city. There are two main lakes, the Upper Lake and the Lower Lake.",
        landmarks: [
          {
            name: "MANIT",
            description:
              "Maulana Azad National Institute of Technology Bhopal is a public technical university located in Bhopal, Madhya Pradesh, India. It is part of a group of publicly funded institutions in India known as National Institutes of Technology.",
          },
          {
            name: "Berasia",
            description:
              "Berasia is a landmark and a nagar palika in Bhopal district in the state of Madhya Pradesh, India.",
          },
        ],
      },
    ],
  },
  {
    name: "Jharkhand",
    description:
      "Jharkhand is a state in eastern India. It's known for its waterfalls, the elegant Jain temples of Parasnath Hill and the elephants and tigers of Betla National Park.",
    city: [
      {
        name: "Dhanbad",
        description:
          "Dhanbad is the second-most populated city in the Indian state of Jharkhand. It ranks as the 33rd largest city in India and is the 42nd largest million-plus urban agglomeration in India.",
        landmarks: [
          {
            name: "IIT(ISM) Dhanbad",
            description:
              "Indian Institute of Technology (Indian School of Mines) Dhanbad is a public technical and research university located in Dhanbad, India. It is an Institute of National Importance. IIT has 18 academic departments covering Engineering.",
          },
          {
            name: "Hirapur",
            description:
              "Hirapur is a census landmark in Balaghat district in the Indian state of Madhya Pradesh.",
          },
        ],
      },
    ],
  },
];

function App() {
  const [selectedStateIndex, setSelectedStateIndex] = useState(0);
  const [selectedCityIndex, setSelectedCityIndex] = useState(0);
  const [selectedLandmarkIndex, setSelectedLandmarkIndex] = useState(0);

  const selectedState = states[selectedStateIndex];
  const selectedCity = selectedState.city[selectedCityIndex];
  const selectedLandmark = selectedCity.landmarks[selectedLandmarkIndex];

  const handleStateChange = (e) => {
    const index = parseInt(e.target.value);
    setSelectedStateIndex(index);
    setSelectedCityIndex(0);
    setSelectedLandmarkIndex(0);
  };

  const handleCityChange = (e) => {
    const index = parseInt(e.target.value);
    setSelectedCityIndex(index);
    setSelectedLandmarkIndex(0);
  };

  const handleLandmarkChange = (e) => {
    setSelectedLandmarkIndex(parseInt(e.target.value));
  };

  return (
    <div id="main" className="container mt-4">
      <h2 className="mb-4">Dropdown React App</h2>

      <div className="mb-3">
        <label htmlFor="state" className="form-label">
          Select State
        </label>
        <select
          id="state"
          className="form-select"
          value={selectedStateIndex}
          onChange={handleStateChange}
        >
          {states.map((state, index) => (
            <option key={index} value={index}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="city" className="form-label">
          Select City
        </label>
        <select
          id="city"
          className="form-select"
          value={selectedCityIndex}
          onChange={handleCityChange}
        >
          {selectedState.city.map((city, index) => (
            <option key={index} value={index}>
              {city.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mb-3">
        <label htmlFor="landmark" className="form-label">
          Select Landmark
        </label>
        <select
          id="landmark"
          className="form-select"
          value={selectedLandmarkIndex}
          onChange={handleLandmarkChange}
        >
          {selectedCity.landmarks.map((landmark, index) => (
            <option key={index} value={index}>
              {landmark.name}
            </option>
          ))}
        </select>
      </div>

      <div className="mt-4">
        <h4>Selected State</h4>
        <div id="state-name">{selectedState.name}</div>
        <div id="state-description">{selectedState.description}</div>

        <h4 className="mt-3">Selected City</h4>
        <div id="city-name">{selectedCity.name}</div>
        <div id="city-description">{selectedCity.description}</div>

        <h4 className="mt-3">Selected Landmark</h4>
        <div id="landmark-name">{selectedLandmark.name}</div>
        <div id="landmark-description">{selectedLandmark.description}</div>
      </div>
    </div>
  );
}

export default App;
