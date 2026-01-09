import { useState } from "react";

function Voucher() {
  const [voucherType, setVoucherType] = useState("");

  // Common fields
  const [invoiceNo, setInvoiceNo] = useState("");
  const [date, setDate] = useState("");
  const [partyName, setPartyName] = useState("");
  const [itemName, setItemName] = useState("");
  const [quantity, setQuantity] = useState("");
  const [rate, setRate] = useState("");
  const [discount, setDiscount] = useState("");
  const [gstRate, setGstRate] = useState("18");
  const [totalAmount, setTotalAmount] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!voucherType) {
      alert("Please select Voucher Type");
      return;
    }

    if (!totalAmount) {
      alert("Please enter Total Amount");
      return;
    }

    const voucherData = {
      voucherType,
      invoiceNo,
      date,
      partyName,
      itemName,
      quantity,
      rate,
      discount,
      gstRate,
      totalAmount,
    };

    console.log("Voucher Saved:", voucherData);
    alert("Voucher saved successfully");
  };

  return (
    <>
      <h2>Voucher Entry</h2>

      <form onSubmit={handleSubmit}>

        {/* Voucher Type */}
        <label>Voucher Type</label>
        <select
          value={voucherType}
          onChange={(e) => setVoucherType(e.target.value)}
        >
          <option value="">-- Select Voucher Type --</option>
          <option value="Sales">Sales</option>
          <option value="Purchase">Purchase</option>
        </select>

        {/* SALES VOUCHER */}
        {voucherType === "Sales" && (
          <>
            <h3>Sales Voucher</h3>

            <label>Invoice Number</label>
            <input
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              placeholder="INV001"
            />

            <label>Sale Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <label>Customer Name</label>
            <input
              value={partyName}
              onChange={(e) => setPartyName(e.target.value)}
              placeholder="Ramesh Stores"
            />

            <label>Item Name</label>
            <input
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Mobile"
            />

            <label>Quantity</label>
            <input
              type="number"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
            />

            <label>Rate</label>
            <input
              type="number"
              value={rate}
              onChange={(e) => setRate(e.target.value)}
            />

            <label>Discount</label>
            <input
              type="number"
              value={discount}
              onChange={(e) => setDiscount(e.target.value)}
            />

            <label>GST Rate (%)</label>
            <select
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
            >
              <option value="5">5</option>
              <option value="12">12</option>
              <option value="18">18</option>
              <option value="28">28</option>
            </select>

            <label>Total Amount</label>
            <input
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              placeholder="35400"
            />
          </>
        )}

        {/* PURCHASE VOUCHER */}
        {voucherType === "Purchase" && (
          <>
            <h3>Purchase Voucher</h3>

            <label>Supplier Name</label>
            <input
              value={partyName}
              onChange={(e) => setPartyName(e.target.value)}
              placeholder="Suresh Electronics"
            />

            <label>Invoice Number</label>
            <input
              value={invoiceNo}
              onChange={(e) => setInvoiceNo(e.target.value)}
              placeholder="PUR123"
            />

            <label>Purchase Date</label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
            />

            <label>Item Name</label>
            <input
              value={itemName}
              onChange={(e) => setItemName(e.target.value)}
              placeholder="Laptop"
            />

            <label>GST Rate (%)</label>
            <select
              value={gstRate}
              onChange={(e) => setGstRate(e.target.value)}
            >
              <option value="5">5</option>
              <option value="12">12</option>
              <option value="18">18</option>
              <option value="28">28</option>
            </select>

            <label>Total Amount</label>
            <input
              type="number"
              value={totalAmount}
              onChange={(e) => setTotalAmount(e.target.value)}
              placeholder="50000"
            />
          </>
        )}

        {voucherType && (
          <div className="form-actions">
            <button type="submit">Save Voucher</button>
          </div>
        )}

      </form>
    </>
  );
}

export default Voucher;
