import { useEffect, useState } from "react";
import { getOpportunities } from "../services/careerService";
import OpportunityCard from "../components/OpportunityCard";

function Careers() {
  const [opportunities, setOpportunities] = useState([]);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [departmentFilter, setDepartmentFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");
  const [locationFilter, setLocationFilter] = useState("All");
  const [selectedOpportunity, setSelectedOpportunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadOpportunities() {
      try {
        const data = await getOpportunities();

        const activeOpportunities = data.filter(
          (opportunity) =>
            opportunity.Status?.toString().trim().toLowerCase() === "active"
        );

        setOpportunities(activeOpportunities);
      } catch (err) {
        setError(
          "We're unable to load current opportunities. Please try again later."
        );
      } finally {
        setLoading(false);
      }
    }

    loadOpportunities();
  }, []);

  const departments = [
    "All",
    ...new Set(
      opportunities
        .map((opportunity) => opportunity.Department)
        .filter(Boolean)
    ),
  ];

  const modes = [
    "All",
    ...new Set(
      opportunities
        .map((opportunity) => opportunity.Mode)
        .filter(Boolean)
    ),
  ];

  const locations = [
    "All",
    ...new Set(
      opportunities
        .map((opportunity) => opportunity.Location)
        .filter(Boolean)
    ),
  ];

  const filteredOpportunities = opportunities.filter((opportunity) => {
    const searchText = search.toLowerCase();

    const matchesSearch =
      opportunity.Title?.toLowerCase().includes(searchText) ||
      opportunity.Skills?.toLowerCase().includes(searchText) ||
      opportunity.Department?.toLowerCase().includes(searchText);

    const matchesType =
      typeFilter === "All" ||
      opportunity.Type?.toLowerCase() === typeFilter.toLowerCase();

    const matchesDepartment =
      departmentFilter === "All" ||
      opportunity.Department === departmentFilter;

    const matchesMode =
      modeFilter === "All" ||
      opportunity.Mode === modeFilter;

    const matchesLocation =
      locationFilter === "All" ||
      opportunity.Location === locationFilter;

    return (
      matchesSearch &&
      matchesType &&
      matchesDepartment &&
      matchesMode &&
      matchesLocation
    );
  });

  if (loading) {
    return (
      <div className="career-content">
        <h1>Loading opportunities...</h1>
      </div>
    );
  }

  if (error) {
    return (
      <div className="career-content">
        <div className="empty-state">
          <h2>Something went wrong</h2>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div>
      <section className="career-hero">
        <h1>Build Your Career With Us</h1>
        <p>
          Explore jobs and internship opportunities at VaultofCodes.
        </p>
      </section>

      <main className="career-content">
        <input
          className="search-box"
          type="text"
          placeholder="Search by title, skills or department..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <div className="filter-buttons">
          <button onClick={() => setTypeFilter("All")}>
            All
          </button>

          <button onClick={() => setTypeFilter("Job")}>
            Jobs
          </button>

          <button onClick={() => setTypeFilter("Internship")}>
            Internships
          </button>
        </div>

        <div className="filters">
          <select
            value={departmentFilter}
            onChange={(e) => setDepartmentFilter(e.target.value)}
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department === "All"
                  ? "All Departments"
                  : department}
              </option>
            ))}
          </select>

          <select
            value={modeFilter}
            onChange={(e) => setModeFilter(e.target.value)}
          >
            {modes.map((mode) => (
              <option key={mode} value={mode}>
                {mode === "All" ? "All Work Modes" : mode}
              </option>
            ))}
          </select>

          <select
            value={locationFilter}
            onChange={(e) => setLocationFilter(e.target.value)}
          >
            {locations.map((location) => (
              <option key={location} value={location}>
                {location === "All"
                  ? "All Locations"
                  : location}
              </option>
            ))}
          </select>
        </div>

        <p>
          <strong>{filteredOpportunities.length}</strong>{" "}
          opportunities available
        </p>

        {filteredOpportunities.length === 0 ? (
          <div className="empty-state">
            <h2>No opportunities found</h2>
            <p>
              No opportunities match your current search or filters.
            </p>
          </div>
        ) : (
          <div className="opportunity-grid">
            {filteredOpportunities.map((opportunity, index) => (
              <OpportunityCard
                key={index}
                opportunity={opportunity}
                onViewDetails={setSelectedOpportunity}
              />
            ))}
          </div>
        )}
      </main>

      {selectedOpportunity && (
        <div
          className="modal-overlay"
          onClick={() => setSelectedOpportunity(null)}
        >
          <div
            className="modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="close-button"
              onClick={() => setSelectedOpportunity(null)}
            >
              ×
            </button>

            <h2>{selectedOpportunity.Title}</h2>

            <p>
              <strong>Type:</strong>{" "}
              {selectedOpportunity.Type}
            </p>

            <p>
              <strong>Department:</strong>{" "}
              {selectedOpportunity.Department}
            </p>

            <p>
              <strong>Location:</strong>{" "}
              {selectedOpportunity.Location}
            </p>

            <p>
              <strong>Work Mode:</strong>{" "}
              {selectedOpportunity.Mode}
            </p>

            <p>
              <strong>Experience:</strong>{" "}
              {selectedOpportunity.Experience}
            </p>

            <p>
              <strong>Duration:</strong>{" "}
              {selectedOpportunity.Duration}
            </p>

            <p>
              <strong>Skills:</strong>{" "}
              {selectedOpportunity.Skills}
            </p>

            <p>
              <strong>Description:</strong>{" "}
              {selectedOpportunity.Description}
            </p>

            <p>
              <strong>Application Deadline:</strong>{" "}
              {selectedOpportunity.Deadline}
            </p>

            <a
              className="modal-apply"
              href={selectedOpportunity.ApplyLink}
              target="_blank"
              rel="noopener noreferrer"
            >
              Apply Now
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default Careers;