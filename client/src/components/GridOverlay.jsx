export default function GridOverlay() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none">
      <div className="absolute inset-0 grid-overlay opacity-30" />
      <div className="absolute inset-0 bg-gradient-to-b from-midnight-black via-transparent to-midnight-black" />
    </div>
  );
}
