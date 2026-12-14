const experiences = [
    {
        company: "Argo Data",
        title: "Software Engineer Intern",
        hash: "f4a7c2e",
        from: "JUN 2026",
        to: "HEAD",
        description: "Built a request-signing library for .NET 8 financial services. Implemented key rotation so teams can upgrade services independently. Wrote 60 tests and traced a rotation bug during integration testing across four services.",
        skills: ["C#", ".NET 8", "ASP.NET Core", "MSTest"],
    },
    {
        company: "William Kerber Software Studio",
        title: "Founding Team Member · Vigil",
        hash: "8d21b4a",
        from: "FEB 2026",
        to: "HEAD",
        description: "Building a live esports scores app with a five-person team. Shipped the responsive web front end, led user interviews and helped pre-launch content reach 112K+ views.",
        skills: ["JavaScript", "HTML", "CSS", "GSAP"],
    },
    {
        company: "OU Language Learning Center",
        title: "Student Programmer",
        hash: "3c9f01d",
        from: "FEB 2025",
        to: "MAY 2026",
        description: "Co-built an intake form that routes 25–50 student requests a day to staff. Maintained placement testing systems and automated SQL reporting across three workflows.",
        skills: ["JavaScript", "HTML", "CSS", "SQL"],
    },
    {
        company: "Delta Tau Delta Fraternity",
        title: "Philanthropy Committee Member",
        hash: "b57e920",
        from: "JAN 2025",
        to: "HEAD",
        description: "Managed the GivePulse app to track fraternity volunteer hours. Onboarded members, imported data, and maintained records. Coordinated with GivePulse reps and helped set up volunteer opportunities.",
        skills: ["App Management", "Data Management", "Volunteer Coordination", "Team Leadership"]
    },
    {
        company: "Velocity Detailing",
        title: "Owner",
        hash: "6a04c8f",
        from: "MAY 2024",
        to: "DEC 2024",
        description: "Launched and scaled a mobile detailing business, completing 30+ projects in 3 months with 98% customer satisfaction. Acquired customers via free marketing platforms (Google, Yelp, TikTok, Instagram, Facebook). Designed and developed the website using CRM software, with additional customization in HTML and CSS.",
        skills: ["Business Development", "Digital Marketing", "Web Design", "Customer Service", "Project Management"]
    },
    {
        company: "Arcis Golf",
        title: "Outside Service Attendant",
        hash: "1e8d3b7",
        from: "SEP 2022",
        to: "AUG 2024",
        description: "Greet and assist golfers for a great experience. Keep carts in top shape and equipment organized. Help with events and smooth daily operations.",
        skills: ["Customer Service", "Equipment Maintenance", "Event Coordination", "Operations Management"]
    }
];

export default function Experience() {
    return (
        <div id="experience" className="experience">

            <div className="experience-grid">
                {experiences.map((exp, index) => (
                    <div key={index} className="experience-card" style={{ "--stagger-index": index }}>
                        <div className="experience-header">
                            <h3 className="company-name">{exp.company}</h3>
                            <span className="duration">
                                <span className="commit-hash">{exp.hash}</span>
                                {" · "}{exp.from}{" → "}
                                {exp.to === "HEAD"
                                    ? <span className="head-ref">HEAD</span>
                                    : exp.to}
                            </span>
                        </div>
                        <h4 className="job-title">{exp.title}</h4>
                        <p className="job-description">{exp.description}</p>
                        <div className="skills-container">
                            {exp.skills.map((skill, skillIndex) => (
                                <span key={skillIndex} className="skill-tag">
                                    {skill}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
