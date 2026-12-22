/** A dotted list that only breaks between items, never inside one. */
export default function Items({ items }: { items: string[] }) {
  return (
    <>
      {items.map((item, i) => (
        <span key={item}>
          <span className="whitespace-nowrap">
            {item}
            {i < items.length - 1 && "\u00a0·"}
          </span>{" "}
        </span>
      ))}
    </>
  );
}
