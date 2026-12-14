const skillGroups = [
    { category: "Languages", items: ["C#", "Go", "Python", "TypeScript", "JavaScript", "C++", "C", "Java", "SQL"] },
    { category: "Frameworks", items: [".NET 8", "ASP.NET Core", "Entity Framework Core", "React", "Next.js", "Node.js"] },
    { category: "AI", items: ["Anthropic API", "MCP", "LLM tool use", "Multi-agent systems"] },
    { category: "Tools", items: ["SQL Server", "SQLite", "Redis", "Git", "GitHub Actions", "Docker", "Linux", "Swagger/OpenAPI"] },
    { category: "Systems", items: ["Applied cryptography", "Authentication", "Key management", "REST APIs", "Concurrency", "Distributed systems", "MSTest", "xUnit"] }
];

export default function Skills() {
    return (
        <div id="skills" className="skills">

            <div className="skills-groups">
                {skillGroups.map((group, index) => (
                    <div key={group.category} className="skills-group" style={{ "--stagger-index": index }}>
                        <h4 className="skills-group-title">{group.category}</h4>
                        <div className="skills-container">
                            {group.items.map((item) => (
                                <span key={item} className="skill-tag">
                                    {item}
                                </span>
                            ))}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
