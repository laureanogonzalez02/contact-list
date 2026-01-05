import { useState } from "react";

const ContactCard = ({
  contact: { name, email, phone, location, picture },
  onDelete,
}) => {
  const [expanded, setExpanded] = useState(false);

  const handleToggle = () => {
    setExpanded((prev) => !prev);
  };

  return (
    <div className="card shadow-sm mb-3" onDoubleClick={handleToggle}>
      <div className="card-body py-3">
        <div className="contact-card d-flex align-items-center justify-content-between">
          <div className="d-flex align-items-center gap-3">
            <img
              src={picture || "https://placehold.co/48"}
              alt="contact picture"
              width={48}
              height={48}
              className="rounded-circle border object-fit-cover flex-shrink-0"
            />

            <div className="lh-sm">
              <h5 className="contact-name mb-1 fw-semibold">
                {name || "Contact Name"}
              </h5>
              <div className="text-muted small">
                {location || "Contact, Location"}
              </div>
            </div>
          </div>

          <div className="contact-details d-flex align-items-center gap-2 flex-shrink-0">
            <button
              type="button"
              className="btn btn-light border rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 36, height: 36 }}
              onClick={handleToggle}
              aria-label="Expand"
              title="Expand"
            >
              <span className="fw-bold">{expanded ? "˄" : "˅"}</span>
            </button>

            <button
              type="button"
              className="btn btn-light border rounded-circle d-flex align-items-center justify-content-center"
              style={{ width: 36, height: 36 }}
              onClick={onDelete}
              aria-label="Delete"
              title="Delete"
            >
              <span className="fw-bold">✕</span>
            </button>
          </div>
        </div>

        {expanded && (
          <div className="mt-3 pt-3 border-top">
            <div className="small">
              <span className="text-muted">Email:</span> {email || "-"}
            </div>
            <div className="small">
              <span className="text-muted">Phone:</span> {phone || "-"}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContactCard;
