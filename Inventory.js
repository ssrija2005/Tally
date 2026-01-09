import { useState } from "react";

function Inventory() {
  const [stockGroup, setStockGroup] = useState("");
  const [unit, setUnit] = useState("Nos");
  const [stockItem, setStockItem] = useState("");
  const [openingQty, setOpeningQty] = useState("");
  const [openingRate, setOpeningRate] = useState("");
  const [gstRate, setGstRate] = useState("18");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!stockGroup || !stockItem) {
      alert("Please fill required fields");
      return;
    }

    const inventoryData = {
      stockGroup,
      unit,
      stockItem,
      openingQty,
      openingRate,
      gstRate,
    };

    console.log("Stock Item Added:", inventoryData);
    alert("Stock item added successfully");
  };

  return (
    <>
      <h2>Inventory / Stock Item</h2>

      <form onSubmit={handleSubmit}>

        {/* Stock Group */}
        <label>Stock Group</label>
        <input
          type="text"
          value={stockGroup}
          onChange={(e) => setStockGroup(e.target.value)}
          placeholder="Electronics"
        />

        {/* Unit */}
        <label>Unit of Measure</label>
        <select value={unit} onChange={(e) => setUnit(e.target.value)}>
          <option>Nos</option>
          <option>Pcs</option>
          <option>Dozen</option>
          <option>Box</option>
          <option>Pair</option>

          <option>Kg</option>
          <option>Gram</option>
          <option>Tonne</option>

          <option>Liters</option>
          <option>Milliliters</option>

          <option>Meter</option>
          <option>Centimeter</option>
          <option>Inch</option>
          <option>Feet</option>
        </select>

        {/* Stock Item */}
        <label>Stock Item</label>
        <input
          type="text"
          value={stockItem}
          onChange={(e) => setStockItem(e.target.value)}
          placeholder="Mobile Phone"
        />

        {/* Opening Quantity */}
        <label>Opening Quantity</label>
        <input
          type="number"
          value={openingQty}
          onChange={(e) => setOpeningQty(e.target.value)}
          placeholder="10"
        />

        {/* Opening Rate */}
        <label>Opening Rate</label>
        <input
          type="number"
          value={openingRate}
          onChange={(e) => setOpeningRate(e.target.value)}
          placeholder="15000"
        />

        {/* GST Rate */}
        <label>GST Rate (%)</label>
        <select value={gstRate} onChange={(e) => setGstRate(e.target.value)}>
          <option value="0">0</option>
          <option value="5">5</option>
          <option value="12">12</option>
          <option value="18">18</option>
          <option value="28">28</option>
        </select>

        <div className="form-actions">
          <button type="submit">Save Stock Item</button>
        </div>

      </form>
    </>
  );
}

export default Inventory;
