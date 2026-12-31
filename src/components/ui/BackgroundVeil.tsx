export function BackgroundVeil() {
  return (
    <>
      <div
        aria-hidden="true"
        className="falcon-background pointer-events-none fixed inset-0 z-0"
      />
      <div
        aria-hidden="true"
        className="ascii-grid-background pointer-events-none fixed inset-0 z-0"
      />
    </>
  );
}
