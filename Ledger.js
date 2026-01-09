import { useState } from "react";

function Ledger() {
  const [ledgerName, setLedgerName] = useState("");
  const [group, setGroup] = useState("Cash-in-Hand");
  const [openingBalance, setOpeningBalance] = useState("");
  const [balanceType, setBalanceType] = useState("Dr");
  const [billWise, setBillWise] = useState("no");
  const [costCenter, setCostCenter] = useState("no");

  const handleSubmit = (e) => {
    e.preventDefault();

    const ledgerData = {
      ledgerName,
      group,
      openingBalance,
      balanceType,
      billWise,
      costCenter,
    };

    console.log("Ledger Created:", ledgerData);
    alert("Ledger created successfully");
  };

  return (
    <div>
      <h2>Create Ledger</h2>

      <form onSubmit={handleSubmit}>
        <label>Ledger Name</label><br />
        <input
          type="text"
          value={ledgerName}
          onChange={(e) => setLedgerName(e.target.value)}
          placeholder="Cash / Bank / Sales"
        /><br /><br />

        <label>Under Group</label><br />
        <select value={group} onChange={(e) => setGroup(e.target.value)}>
          <option>Assets</option>
          <option>Income</option>
          <option>Expense</option>
          <option>Liability</option>
        </select><br /><br />

        <label>Opening Balance</label><br />
        <input
          type="number"
          value={openingBalance}
          onChange={(e) => setOpeningBalance(e.target.value)}
        /><br /><br />

        <label>Debit / Credit</label><br />
        <select value={balanceType} onChange={(e) => setBalanceType(e.target.value)}>
          <option>Dr</option>
          <option>Cr</option>
        </select><br /><br />

        <label>Bill-wise Details?</label><br />
        <input
          type="radio"
          checked={billWise === "yes"}
          onChange={() => setBillWise("yes")}
        /> Yes
        <input
          type="radio"
          checked={billWise === "no"}
          onChange={() => setBillWise("no")}
        /> No
        <br /><br />

        <label>Cost Centres?</label><br />
        <input
          type="radio"
          checked={costCenter === "yes"}
          onChange={() => setCostCenter("yes")}
        /> Yes
        <input
          type="radio"
          checked={costCenter === "no"}
          onChange={() => setCostCenter("no")}
        /> No
        <br /><br />

        <div className="form-actions">
  <button type="submit">Save Ledger</button>
</div>

      </form>
    </div>
  );
}

export default Ledger;
