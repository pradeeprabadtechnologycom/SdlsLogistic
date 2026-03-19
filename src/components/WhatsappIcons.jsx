import { FaWhatsapp } from "react-icons/fa";
import "../Style/WhatsappIcons.css";

const WhatsappIcons = () => {
  return (
    <div className="whatsapp-float-container">
      <a
        href="https://wa.me/9024063230"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-float-button"
        aria-label="Chat on WhatsApp"
      >
        <FaWhatsapp className="whatsapp-icon" />
      </a>
    </div>
  );
};

export default WhatsappIcons;
