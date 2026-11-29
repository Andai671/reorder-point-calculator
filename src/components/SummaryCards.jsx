import { getStatus } from "../lib/inventory";
import "./SummaryCards.css";

function SummaryCards({ products }) {
  const orderNowCount = products.filter(
    (product) => getStatus(product) === "Order Now",
  ).length;
  const orderSoonCount = products.filter(
    (product) => getStatus(product) === "Order Soon",
  ).length;
  const healthyCount = products.filter(
    (product) => getStatus(product) === "Healthy",
  ).length;

  return (
    <div className="summary-cards">
      <div className="card">
        <span className="card-label">Order Now</span>
        <span className="card-count">{orderNowCount}</span>
      </div>
      <div className="card">
        <span className="card-label">Order Soon</span>
        <span className="card-count">{orderSoonCount}</span>
      </div>
      <div className="card">
        <span className="card-label">Healthy</span>
        <span className="card-count">{healthyCount}</span>
      </div>
    </div>
  );
}

export default SummaryCards;
