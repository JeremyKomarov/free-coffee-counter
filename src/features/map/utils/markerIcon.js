import L from "leaflet";

function escapeHtml(text) {
  return String(text).replace(
    /[&<>"']/g,
    (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]
  );
}

// HTML pin, so no image assets are needed. Colors come from CSS tokens.
export function createPinIcon({ label = "", ready = false, selected = false } = {}) {
  const classes = ["coffee-pin", ready && "coffee-pin--ready", selected && "coffee-pin--selected"]
    .filter(Boolean)
    .join(" ");

  return L.divIcon({
    className: "coffee-pin-wrap",
    html: `<span class="${classes}"><span class="coffee-pin__label">${escapeHtml(label)}</span></span>`,
    iconSize: [44, 52],
    iconAnchor: [22, 50],
    popupAnchor: [0, -46],
  });
}
