import StatusBadge from "./StatusBadge";
import { getStatus, calcDaysOfCover } from "../lib/inventory";
import "./ProductTable.css";

function ProductTable({ products, onDeleteProduct, onEditProduct }) {
  return (
    <div className="table-wrapper">
      <table>
        <thead>
          <tr>
            <th>SKU</th>
            <th>Product Name</th>
            <th className="num">Current Stock</th>
            <th className="num">Avg Daily Sales</th>
            <th className="num">Lead Time</th>
            <th className="num">Safety Days</th>
            <th>Status</th>
            <th className="num">Days of Cover</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {products.map((product) => {
            const daysOfCover = calcDaysOfCover(product);

            return (
              <tr key={product.id}>
                <td>{product.sku}</td>
                <td>{product.name}</td>
                <td className="num">{product.current_stock}</td>
                <td className="num">{product.avg_daily_sales}</td>
                <td className="num">{product.lead_time_days}</td>
                <td className="num">{product.safety_days}</td>
                <td>
                  <StatusBadge status={getStatus(product)} />
                </td>
                <td className="num">
                  {daysOfCover === Infinity
                    ? "No Sales"
                    : Math.round(daysOfCover)}
                </td>
                <td>
                  <div className="row-actions">
                    <button onClick={() => onEditProduct(product)}>Edit</button>
                    <button
                      className="btn-danger"
                      onClick={() => onDeleteProduct(product)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default ProductTable;
