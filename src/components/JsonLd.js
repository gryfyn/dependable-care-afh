export default function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data, (_, value) => value == null ? undefined : value)
          .replace(/</g, "\\u003c"),
      }}
    />
  );
}
