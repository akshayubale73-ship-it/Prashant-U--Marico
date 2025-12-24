function calculateExpiry() {
  const mfgDate = document.getElementById("mfgDate").value;
  const shelfLife = parseInt(document.getElementById("shelfLife").value);
  if (!mfgDate || !shelfLife) {
    document.getElementById("expiryResult").innerText = "Please enter valid inputs.";
    return;
  }
  const date = new Date(mfgDate);
  date.setDate(date.getDate() + shelfLife);
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const year = date.getFullYear();
  document.getElementById("expiryResult").innerText = `Expiry Date: ${day}/${month}/${year}`;
}

function calculateUSP() {
  const mrp = parseFloat(document.getElementById("mrp").value);
  const weight = parseFloat(document.getElementById("weight").value);
  if (!mrp || !weight || weight <= 0) {
    document.getElementById("uspResult").innerText = "Please enter valid inputs.";
    return;
  }
  const usp = (mrp / weight).toFixed(2);
  document.getElementById("uspResult").innerText = `USP: ₹${usp} per gram`;
}
