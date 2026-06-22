import { useMemo, useState } from "react";
import { FaSearch, FaEye, FaEdit, FaChevronDown } from "react-icons/fa";
import MultiSelect from "../components/MultiSelect.jsx";
import EmptyState from "../components/EmptyState.jsx";
import { accessControlData } from "../data/accessControlData.js";

export default function SearchPage() {
  const data = accessControlData;

  const categories = useMemo(
    () => [...new Set(data.map((item) => item.category))],
    [data],
  );
  const subCategories = useMemo(
    () => [...new Set(data.map((item) => item.subCategory))],
    [data],
  );

  const [role, setRole] = useState("");
  const [accessControlType, setAccessControlType] = useState("Field Level");
  const [selectedCategories, setSelectedCategories] = useState(categories);
  const [selectedSubCategories, setSelectedSubCategories] =
    useState(subCategories);
  const [hasSearched, setHasSearched] = useState(false);
  const [appliedFilters, setAppliedFilters] = useState({
    role: "",
    accessControlType: "Field Level",
    categories,
    subCategories,
  });

  const accessLevel =
    appliedFilters.accessControlType === "Record Level" ? "record" : "field";

  const filteredData = useMemo(
    () =>
      data.filter((row) => {
        const roleQuery = appliedFilters.role.trim().toLowerCase();
        const matchesRole =
          !roleQuery || row.role.toLowerCase().includes(roleQuery);
        const matchesCategories =
          !appliedFilters.categories ||
          appliedFilters.categories.length === 0 ||
          appliedFilters.categories.includes(row.category);
        const matchesSubCategories =
          !appliedFilters.subCategories ||
          appliedFilters.subCategories.length === 0 ||
          appliedFilters.subCategories.includes(row.subCategory);
        const matchesAccessType = row.accessLevel === accessLevel;

        return (
          matchesRole &&
          matchesCategories &&
          matchesSubCategories &&
          matchesAccessType
        );
      }),
    [data, appliedFilters, accessLevel],
  );

  const handleSearch = () => {
    setAppliedFilters({
      role,
      accessControlType,
      categories: selectedCategories,
      subCategories: selectedSubCategories,
    });
    setHasSearched(true);
  };

  const handleClear = () => {
    setRole("");
    setAccessControlType("Field Level");
    setSelectedCategories(categories);
    setSelectedSubCategories(subCategories);
    setAppliedFilters({
      role: "",
      accessControlType: "Field Level",
      categories,
      subCategories,
    });
    setHasSearched(false);
  };

  return (
    <>
      <div className="breadcrumb">
        Home &gt; Admin &gt; Access Control &gt; Search
      </div>
      <div className="card">
        <div className="card-header">
          <h2>Maintain Role Level Access Control</h2>
          <FaChevronDown />
        </div>

        <h3 className="search-criteria-title">Search Criteria</h3>

        <div className="form-grid">
          <div className="form-field">
            <label>Role</label>
            <div className="input-with-icon">
              <input
                value={role}
                onChange={(event) => setRole(event.target.value)}
                placeholder="Search role"
                aria-label="Role search"
              />
              <FaSearch className="field-icon" />
            </div>
          </div>

          <div className="form-field">
            <label>Access Control Type</label>
            <div className="select-wrapper">
              <select
                value={accessControlType}
                onChange={(event) => setAccessControlType(event.target.value)}
              >
                <option>Field Level</option>
                <option>Record Level</option>
              </select>
              <FaChevronDown className="select-arrow" />
            </div>
          </div>

          <MultiSelect
            label="Case Category"
            options={categories}
            selected={selectedCategories}
            onChange={setSelectedCategories}
          />

          <MultiSelect
            label="Case Sub-category"
            options={subCategories}
            selected={selectedSubCategories}
            onChange={setSelectedSubCategories}
          />
        </div>

        <div className="actions">
          <button type="button" className="clear-btn" onClick={handleClear}>
            Clear
          </button>
          <button type="button" className="search-btn" onClick={handleSearch}>
            Search
          </button>
        </div>
      </div>

      {!hasSearched ? (
        <EmptyState />
      ) : (
        <div className="card">
          <div className="table-header">
            <h3>Access Controls</h3>
            <span className="result-count">
              {filteredData.length} result{filteredData.length !== 1 ? "s" : ""}
            </span>
          </div>

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>Case Category</th>
                  <th>Case Sub Category</th>
                  <th>Field Name</th>
                  <th>Access Type</th>
                  <th>Masking Preview</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {filteredData.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="empty-state">
                      No access controls match your search criteria.
                    </td>
                  </tr>
                ) : (
                  filteredData.map((row) => (
                    <tr key={row.id} className="table-row">
                      <td>{row.category}</td>
                      <td>{row.subCategory}</td>
                      <td>{row.fieldName}</td>
                      <td>{row.accessType}</td>
                      <td>{row.preview}</td>
                      <td className="actions-cell">
                        <div className="row-actions">
                          <FaEye title="View" />
                          <FaEdit title="Edit" />
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </>
  );
}
