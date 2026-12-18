import { useLanguage } from "../context/Language.jsx";
import { sellerLocation } from "../data/sellerLocations.js";
import Icon from "./ui/Icon.jsx";

export default function SellerLocation({ business, showSource = false }) {
  const { t } = useLanguage();
  const location = sellerLocation(business);
  if (!location) return <p className="muted location">{t("Seller location not confirmed")}</p>;
  const label = t(location.label);
  return <div className="seller-location">
    {location.href ? <a href={location.href} className="seller-location-link" target="_blank" rel="noopener noreferrer"
      aria-label={t("Seller location: {location} (Google Maps, new tab)", { location: label })}>
      <Icon name="location" size={18} />
      <span>{label}</span>
      <Icon name="external" size={13} />
    </a> : <div className="seller-location-unmapped">
      <span className="seller-location-label"><Icon name="location" size={18} /> {label}</span>
      <a href={location.sourceUrl} target="_blank" rel="noopener noreferrer"
        aria-label={t("Confirm location with seller (new tab)")}>{t("Confirm location")} <Icon name="external" size={13} /></a>
    </div>}
    {showSource && <div className="seller-location-source">
      <small>{t("Confirm the location and visitor access with the seller before travelling.")}</small>
      {location.href && <a href={location.sourceUrl} target="_blank" rel="noopener noreferrer">{t("Seller's location source (new tab)")}</a>}
    </div>}
  </div>;
}
