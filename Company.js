import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Company() {
  const navigate = useNavigate();

  // Basic company details
  const [companyName, setCompanyName] = useState("");
  const [mailingName, setMailingName] = useState("");
  const [address, setAddress] = useState("");

  // Location & contact
  const [country] = useState("India");
  const [state, setState] = useState("Tamil Nadu");
  const [pincode, setPincode] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");

  // Accounting period
  const [financialYear, setFinancialYear] = useState("2025-04-01");
  const [booksFrom, setBooksFrom] = useState("2025-04-01");

  // GST
  const [gstRegistered, setGstRegistered] = useState("no");
  const [gstin, setGstin] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!companyName || !mailingName || !address) {
      alert("Please fill all mandatory fields");
      return;
    }

    if (gstRegistered === "yes" && gstin.trim() === "") {
      alert("GSTIN is required");
      return;
    }

    const companyData = {
      companyName,
      mailingName,
      address,
      country,
      state,
      pincode,
      phone,
      email,
      financialYear,
      booksFrom,
      gstRegistered,
      gstin,
    };

    console.log("Company Created:", companyData);
    navigate("/ledger");
  };

  return (
    <>
      <h2>Create Company</h2>

      <form onSubmit={handleSubmit}>

        {/* Company Name */}
        <label>Company Name</label>
        <input
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
          placeholder="ABC Traders"
        />

        {/* Mailing Name */}
        <label>Mailing Name</label>
        <input
          value={mailingName}
          onChange={(e) => setMailingName(e.target.value)}
          placeholder="Name shown on bills"
        />

        {/* Address */}
        <label>Address</label>
        <textarea
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          placeholder="Trichy, Tamil Nadu"
        />

        {/* Country */}
        <label>Country</label>
        <input value={country} disabled />

        {/* State */}
        <label>State</label>
        <select value={state} onChange={(e) => setState(e.target.value)}>
          <option>Andhra Pradesh</option>
  <option>Arunachal Pradesh</option>
  <option>Assam</option>
  <option>Bihar</option>
  <option>Chhattisgarh</option>
  <option>Goa</option>
  <option>Gujarat</option>
  <option>Haryana</option>
  <option>Himachal Pradesh</option>
  <option>Jharkhand</option>
  <option>Karnataka</option>
  <option>Kerala</option>
  <option>Madhya Pradesh</option>
  <option>Maharashtra</option>
  <option>Manipur</option>
  <option>Meghalaya</option>
  <option>Mizoram</option>
  <option>Nagaland</option>
  <option>Odisha</option>
  <option>Punjab</option>
  <option>Rajasthan</option>
  <option>Sikkim</option>
  <option>Tamil Nadu</option>
  <option>Telangana</option>
  <option>Tripura</option>
  <option>Uttar Pradesh</option>
  <option>Uttarakhand</option>
  <option>West Bengal</option>

  {/* Union Territories */}
  <option>Andaman and Nicobar Islands</option>
  <option>Chandigarh</option>
  <option>Dadra and Nagar Haveli and Daman and Diu</option>
  <option>Delhi</option>
  <option>Jammu and Kashmir</option>
  <option>Ladakh</option>
  <option>Lakshadweep</option>
  <option>Puducherry</option>
        </select>

        {/* Pincode */}
        <label>Pincode</label>
        <input
          type="number"
          value={pincode}
          onChange={(e) => setPincode(e.target.value)}
          placeholder="620001"
        />

        {/* Phone */}
        <label>Phone Number</label>
        <input
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="9876543210"
        />

        {/* Email */}
        <label>Email</label>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="abc@gmail.com"
        />

        {/* Financial Year */}
        <label>Financial Year (From)</label>
        <input
          type="date"
          value={financialYear}
          onChange={(e) => setFinancialYear(e.target.value)}
        />

        {/* Books Beginning From */}
        <label>Books Beginning From</label>
        <input
          type="date"
          value={booksFrom}
          onChange={(e) => setBooksFrom(e.target.value)}
        />

        {/* GST Registered */}
        <label>GST Registered?</label>
        <div className="radio-group">
          <label>
            <input
              type="radio"
              checked={gstRegistered === "yes"}
              onChange={() => setGstRegistered("yes")}
            />
            Yes
          </label>

          <label>
            <input
              type="radio"
              checked={gstRegistered === "no"}
              onChange={() => setGstRegistered("no")}
            />
            No
          </label>
        </div>

        {/* GSTIN – only if Yes */}
        {gstRegistered === "yes" && (
          <>
            <label>GSTIN</label>
            <input
              value={gstin}
              onChange={(e) => setGstin(e.target.value)}
              placeholder="22AAAAA0000A1Z5"
            />
          </>
        )}

        {/* Action Button */}
        <div className="form-actions">
          <button type="submit">Save & Continue</button>
        </div>

      </form>
    </>
  );
}

export default Company;
