function OpportunityCard({ opportunity, onViewDetails }) {
  return (
    <div className="opportunity-card">
      <h2>{opportunity.Title}</h2>

      <p>
        <strong>Type:</strong> {opportunity.Type}
      </p>

      <p>
        <strong>Department:</strong> {opportunity.Department}
      </p>

      <p>
        <strong>Location:</strong> {opportunity.Location}
      </p>

      <p>
        <strong>Mode:</strong> {opportunity.Mode}
      </p>

      <p>
        <strong>Experience:</strong> {opportunity.Experience}
      </p>

      <p>
        <strong>Duration:</strong> {opportunity.Duration}
      </p>

      <p>
        <strong>Skills:</strong> {opportunity.Skills}
      </p>

      <p>{opportunity.Description}</p>

      <p>
        <strong>Deadline:</strong> {opportunity.Deadline}
      </p>

      <div className="card-actions">
        <button onClick={() => onViewDetails(opportunity)}>
          View Details
        </button>

        <a
          href={opportunity.ApplyLink}
          target="_blank"
          rel="noopener noreferrer"
        >
          Apply Now
        </a>
      </div>
    </div>
  );
}

export default OpportunityCard;