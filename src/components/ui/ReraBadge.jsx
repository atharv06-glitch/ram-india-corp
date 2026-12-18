export default function ReraBadge({ reraNumber, qrImage, compact = false, theme = 'light' }) {
  // The design shows nothing until a registration number has been added.
  if (!reraNumber) return null;

  const textColor = theme === 'dark' ? 'text-white/60' : 'text-muted';
  const borderColor = theme === 'dark' ? 'border-white/15' : 'border-ink/10';

  return (
    <div
      className={`inline-flex items-center gap-2 text-[11px] ${textColor} ${
        compact ? '' : `border ${borderColor} px-2.5 py-1`
      }`}
    >
      {qrImage && (
        <img
          src={qrImage}
          alt={`MahaRERA QR code ${reraNumber}`}
          width={32}
          height={32}
          loading="lazy"
          className="h-8 w-8 object-contain"
        />
      )}
      <span>
        MahaRERA No.: {reraNumber}
      </span>
    </div>
  );
}
