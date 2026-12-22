type JsonLdProps = {
  data: Record<string, unknown>;
};

/**
 * Renders structured data. `<` is escaped so the JSON can never close the
 * surrounding script element.
 */
export function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, "\\u003c");

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
