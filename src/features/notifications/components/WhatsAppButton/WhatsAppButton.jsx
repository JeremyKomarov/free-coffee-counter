import { MessageCircle } from "lucide-react";
import { buildWhatsAppLink } from "../../utils/whatsapp";
import styles from "./WhatsAppButton.module.scss";

export default function WhatsAppButton({ message, children = "WhatsApp me" }) {
  return (
    <a
      className={styles.button}
      href={buildWhatsAppLink(message)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <MessageCircle className={styles.icon} aria-hidden="true" />
      <span>{children}</span>
    </a>
  );
}
