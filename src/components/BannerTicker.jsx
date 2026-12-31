const ITEMS = [
  'Lathe turning',
  'Slotting & keyways',
  'Surface grinding',
  '25 years maintenance support',
  '2 orders completed',
  'Bhiwadi workshop',
  'Drawing, sample or sketch',
];

export default function BannerTicker() {
  const loop = [...ITEMS, ...ITEMS];

  return (
    <div className="banner-ticker" aria-hidden="true">
      <div className="banner-track">
        {loop.map((item, i) => (
          <span key={`${item}-${i}`}>{item}</span>
        ))}
      </div>
    </div>
  );
}
