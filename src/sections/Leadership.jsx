const leadership = [
    {
        organization: "Google Developer Group (GDG) - University of Oklahoma",
        title: "President · Previously Connections Coordinator",
        duration: "SEP 2025 - PRESENT",
        description: "I lead the officer team for OU’s 110+ member chapter. We’re bringing back hands-on workshops and career events with campus organizations and the computer science department."
    }
];

export default function Leadership() {
    return (
        <div id="leadership" className="leadership">

            <div className="leadership-grid">
                {leadership.map((role, index) => (
                    <div key={index} className="leadership-card" style={{ "--stagger-index": index }}>
                        <div className="leadership-header">
                            <h3 className="org-name">{role.organization}</h3>
                            <span className="duration">{role.duration}</span>
                        </div>
                        <h4 className="role-title">{role.title}</h4>
                        <p className="role-description">{role.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
