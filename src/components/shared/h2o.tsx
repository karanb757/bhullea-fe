/** "H₂O" drawn with a real subscript: the site font has no ₂ glyph. */
export function H2O() {
  return (
    <span className="whitespace-nowrap">
      H<sub className="bottom-[-0.1em] text-[0.62em]">2</sub>O
    </span>
  );
}
