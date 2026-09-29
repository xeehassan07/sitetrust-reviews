import LegalLayout from "@/components/LegalLayout";

type LegalSection = { heading: string; paragraphs?: string[]; list?: string[] };
type LegalDoc = {
  title: string;
  description: string;
  updated: string;
  sections: LegalSection[];
};

/** Renders a localized legal document (title/description/updated + sections). */
export default function LegalPage({ doc }: { doc: LegalDoc }) {
  return (
    <LegalLayout
      title={doc.title}
      description={doc.description}
      updated={doc.updated}
    >
      {doc.sections.map((s) => (
        <section key={s.heading}>
          <h2>{s.heading}</h2>
          {s.paragraphs?.map((p) => (
            <p key={p}>{p}</p>
          ))}
          {s.list && (
            <ul>
              {s.list.map((li) => (
                <li key={li}>{li}</li>
              ))}
            </ul>
          )}
        </section>
      ))}
    </LegalLayout>
  );
}
