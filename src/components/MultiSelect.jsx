import { useEffect, useRef, useState } from "react";
import { FaChevronDown } from "react-icons/fa";

export default function MultiSelect({ label, options, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (ref.current && !ref.current.contains(event.target)) {
        setOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const toggleOption = (option) => {
    if (selected.includes(option)) {
      onChange(selected.filter((item) => item !== option));
    } else {
      onChange([...selected, option]);
    }
  };

  const removeOption = (option, event) => {
    event.stopPropagation();
    onChange(selected.filter((item) => item !== option));
  };

  return (
    <div className="form-field" ref={ref}>
      <label>{label}</label>
      <div
        className={`multi-select ${open ? "open" : ""}`}
        onClick={() => setOpen(!open)}
        role="button"
        tabIndex={0}
        onKeyDown={(event) => {
          if (event.key === "Enter" || event.key === " ") {
            setOpen(!open);
          }
        }}
      >
        <div className="multi-select-chips">
          {selected.map((chip) => (
            <span key={chip} className="chip">
              {chip}
              <button
                type="button"
                className="chip-remove"
                onClick={(event) => removeOption(chip, event)}
                aria-label={`Remove ${chip}`}
              >
                ✕
              </button>
            </span>
          ))}
        </div>
        <FaChevronDown className="multi-select-arrow" />

        {open && (
          <ul
            className="multi-select-dropdown"
            onClick={(event) => event.stopPropagation()}
          >
            {options.map((option) => (
              <li key={option}>
                <label>
                  <input
                    type="checkbox"
                    checked={selected.includes(option)}
                    onChange={() => toggleOption(option)}
                  />
                  {option}
                </label>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
