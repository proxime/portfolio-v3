/** "Technologies" heading with a plain list of names; closes a job or a project description. */
export function TechList({ heading, items }: { heading: string; items: string[] }) {
  return (
    <>
      <h4 className="mb-2.5 text-muted">{heading}</h4>
      <ul className="flex flex-wrap gap-x-6 gap-y-1.5 font-semibold">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </>
  );
}
