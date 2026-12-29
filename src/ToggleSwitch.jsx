import "./ToggleSwitch.css";
import { useState } from "react";

function ToggleSwitch() {
  const [isOn, setIsOn] = useState(false);

  const handleToggleSwitch = () => {
    setIsOn(!isOn);
  };

  const checkIsOn = isOn ? "on" : "off";
  const toggleBgcolor = { backgroundColor: isOn ? "#4caf50" : "" };

  return (
    <>
      <div
        className="toggle-switch"
        style={toggleBgcolor}
        onClick={handleToggleSwitch}
      >
        <div className={`switch ${checkIsOn}`}>
          <span className="switch-state">{checkIsOn}</span>
        </div>
      </div>
    </>
  );
}
export default ToggleSwitch;
