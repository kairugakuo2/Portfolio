export const projects = [
    {
        name: "Gedis",
        description: "A Redis-compatible server in Go. It speaks RESP over TCP, handles concurrent clients and replays an append-only log on startup.",
        duration: "SEP 2026", tech: ["Go", "TCP", "Concurrency"],
        github: "https://github.com/kairugakuo2/Gedis"
    },
    {
        name: "Morning Negotiation",
        duration: "AUG 2026",
        tech: ["Python", "FastMCP", "LM Studio", "SQLite", "Anthropic API"],
        description: "Using Strava data through MCP, two agents decide what to run today. The coach follows the training plan, while the athlete argues for how you feel.",
        github: "https://github.com/kairugakuo2/Morning-Negotiation"
    },
    {
        name: "StudySync",
        duration: "AUG 2025 - DEC 2025",
        description: "Collaborative study platform combining real-time collaboration tools with a dashboard-based workflow for exam prep.",
        highlights: [
            "Acted as technical lead for a 5-person team, coordinating sprints, task ownership, and delivery",
            "Built the frontend architecture, including authentication flow and dashboard-based feature layout",
            "Established modular file structure enabling parallel development with minimal conflicts",
            "Delivered end-to-end (demo, documentation, submission), earning a perfect grade"
        ],
        tech: ["React", "JavaScript", "Git", "Vercel"],
        github: "https://github.com/kairugakuo2/StudySync"
    },
    {
        name: "URL Shortener API",
        duration: "SEP 2025 - PRESENT",
        description: "REST API for creating short links, tracking redirects, and recording clicks.",
        highlights: [
            "Implemented robust input validation and centralized error handling with ProblemDetails responses (400, 404, 500)",
            "Tested endpoints with Swagger/OpenAPI; added health checks and seeding routines for reliability",
            "Implemented xUnit tests, Docker containerization, and GitHub Actions CI for automated build/test pipelines"
        ],
        tech: ["C#", "ASP.NET Core", "SQLite", "EF Core"],
        github: "https://github.com/kairugakuo2/url-shortener-minimal"
    },
    {
        name: "Sooner Planner",
        duration: "JUN 2025",
        description: "Class scheduler generating 1,000+ possible combinations from OU course data and user filters.",
        highlights: [
            "Crafted a responsive UI with React and Tailwind, supporting mobile and desktop views",
            "Engineered state logic to handle dynamic schedule rendering and real-time conflict detection"
        ],
        tech: ["TypeScript", "React", "Next.js", "Tailwind CSS"],
        github: "https://github.com/kairugakuo2/sooner-planner"
    }
];
