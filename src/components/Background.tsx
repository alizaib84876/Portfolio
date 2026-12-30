import { certifications, education } from "../data";

export function Background() {
  const credentials = [
    {
      heading: "Education",
      items: education.map(item => ({
        title: item.credential,
        institution: item.school,
        date: [item.dates, item.detail].filter(Boolean).join(" · "),
        courses: item.courses,
      })),
    },
    {
      heading: "Certifications",
      items: [...certifications].reverse().map(item => ({
        title: item.name,
        institution: item.issuer,
        date: item.date,
        courses: [] as string[],
      })),
    },
  ];

  return (
    <div className="section academic" id="education">
      {credentials.map(({ heading, items }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          <ol className="degrees">
            {items.map(item => (
              <li key={item.title}>
                <div className="academic-date">{item.date}</div>
                <h3>{item.title}</h3>
                <p>{item.institution}</p>
                {item.courses.length > 0 && (
                  <details>
                    <summary>Coursework ({item.courses.length})</summary>
                    <ul>{item.courses.map(course => <li key={course}>{course}</li>)}</ul>
                  </details>
                )}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
