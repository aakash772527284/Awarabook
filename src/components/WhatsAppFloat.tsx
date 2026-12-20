export default function WhatsAppFloat({
  whatsappDigits = "917840871273",
}: {
  whatsappDigits?: string;
}) {
  return (
    <a
      href={`https://wa.me/${whatsappDigits}?text=${encodeURIComponent(
        "Namaste Awarabook! I want to plan a trip."
      )}`}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat on WhatsApp"
    >
      <i className="bi bi-whatsapp"></i>
    </a>
  );
}
