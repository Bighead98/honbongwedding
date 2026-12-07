import type { Invitation } from "../config/invitation";

export default function TravelDirections({ venue }: { venue: Invitation["venue"] }) {
  const { bus, parkingLots, notices } = venue;
  return (
    <div className="directions">
      <div className="travel-card">
        <h3>{bus ? "지하철" : "대중교통"}</h3>
        {venue.transit.length ? (
          <ul className="travel-lines">
            {venue.transit.map((line) => <li key={line}>{line}</li>)}
          </ul>
        ) : <p className="muted">대중교통 안내를 준비 중입니다.</p>}
      </div>
      {bus && (
        <div className="travel-card">
          <h3>버스</h3>
          <p className="travel-stops"><strong>가까운 정류장</strong> {bus.stops.join(", ")}</p>
          <p className="travel-route-label">주변 정류장을 지나는 주요 노선</p>
          <dl className="travel-routes">
            {bus.routes.map(({ label, numbers }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{numbers.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      )}
      <div className="travel-card">
        <h3>자가용 및 주차</h3>
        {venue.parking.length ? (
          <ul className="travel-lines">
            {venue.parking.map((line) => <li key={line}>{line}</li>)}
          </ul>
        ) : <p className="muted">주차 위치와 이용 안내를 준비 중입니다.</p>}
        {parkingLots?.length ? (
          <ul className="travel-parking-list" aria-label="이용 가능한 주차장과 건물 주소">
            {parkingLots.map(({ name, address }) => (
              <li key={name}>
                <strong>{name}</strong>
                {address && (
                  <a href={`https://map.naver.com/v5/search/${encodeURIComponent(address)}`} target="_blank" rel="noopener noreferrer">
                    {address} ↗
                  </a>
                )}
              </li>
            ))}
          </ul>
        ) : null}
      </div>
      {notices?.length ? (
        <div className="travel-card">
          <h3>ATM 안내</h3>
          {notices.map((line) => <p key={line}>{line}</p>)}
        </div>
      ) : null}
    </div>
  );
}
