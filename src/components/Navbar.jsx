import { Sun } from "lucide-react";
import UnitsDropdown from "./UnitsDropdown.jsx";

export default function Navbar({ units, setUnit, applyPreset, activePreset }) {
  return (
    <div className="flex items-center justify-between mb-14">
      <div className="flex items-center gap-2.5">
        <span className="font-display font-bold text-xl text-[#2B2845]">
          iRattle Weather App
        </span>
      </div>

      <UnitsDropdown
        units={units}
        setUnit={setUnit}
        applyPreset={applyPreset}
        activePreset={activePreset}
      />
    </div>
  );
}
