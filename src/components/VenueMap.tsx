import type { Invitation } from "../config/invitation";
import Icon from "./Icon";
export default function VenueMap({ venue }: { venue: Invitation["venue"] }) {
  if (venue.confirmed && venue.mapEmbed)
    return (
      <div className="venue-map">
        <iframe
          src={venue.mapEmbed}
          title={`${venue.name} 카카오 지도`}
          loading="lazy"
          sandbox="allow-scripts allow-popups allow-popups-to-escape-sandbox"
        />
      </div>
    );
  return (
    <div className="map-placeholder">
      <Icon name="pin" size={29} />
      <p>{venue.confirmed ? venue.name : "반가운 만남을 기다리는 곳"}</p>
      <span>
        {venue.confirmed
          ? "아래 지도에서 위치와 경로를 확인해 주세요"
          : "장소 확정 후 지도에서 확인하실 수 있어요"}
      </span>
    </div>
  );
}
