import React, { useEffect, useState } from "react";
import "../../styles/locationPrompt.scss";

const STORAGE_COORDS = "wedeazzy_user_coords"; // { lat, lon }
const STORAGE_CITY = "wedeazzy_user_city";
const STORAGE_DECLINED = "wedeazzy_user_location_declined";

const LocationPrompt = ({ open, onClose }) => {
  const [isOpen, setIsOpen] = useState(open);
  const [status, setStatus] = useState("");

  useEffect(() => {
    setIsOpen(open);
  }, [open]);

  const handleDecline = () => {
    localStorage.setItem(STORAGE_DECLINED, "true");
    setIsOpen(false);
    if (onClose) onClose(false);
    try {
      window.dispatchEvent(new Event("wedeazzy:location-declined"));
    } catch (e) {}
  };

  const handleAllow = () => {
    if (!navigator?.geolocation) {
      setStatus("Geolocation is not supported by your browser.");
      return;
    }

    setStatus("Requesting location…");
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        const coords = { lat: pos.coords.latitude, lon: pos.coords.longitude };
        localStorage.setItem(STORAGE_COORDS, JSON.stringify(coords));
        // Inform other parts of the app that location changed
        try {
          window.dispatchEvent(new Event("wedeazzy:location-changed"));
        } catch (e) {}
        localStorage.removeItem(STORAGE_DECLINED);
        setStatus("Location saved.");
        setIsOpen(false);
        if (onClose) onClose(true);
      },
      (error) => {
        setStatus("Unable to obtain location: " + error.message);
        if (onClose) onClose(false);
        setIsOpen(false);
      },
      { enableHighAccuracy: true, maximumAge: 5 * 60 * 1000 }
    );
  };

  if (!isOpen) return null;

  return (
    <div className="location-prompt-overlay">
      <div className="location-prompt-modal">
        <h3>Share location?</h3>
        <p>
          Allow Pets24x7 to access your location to show nearby clinics and
          services.
        </p>
        {status && <p className="status">{status}</p>}
        <div className="buttons">
          <button className="btn btn-ghost" onClick={handleDecline}>
            Not now
          </button>
          <button className="btn btn-primary" onClick={handleAllow}>
            Allow location
          </button>
        </div>
      </div>
    </div>
  );
};

export default LocationPrompt;
