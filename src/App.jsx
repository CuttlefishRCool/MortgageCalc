import './App.css'
import { useState } from 'react';


function App() {
 const [balance, setBalance] = useState(0);  // Fix 1: Start with 0, not null
const [rate, setRate] = useState(0);        // Fix 1: Start with 0, not null

function handleBalanceChange(event) {
  setBalance(Number(event.target.value));    // Fix 2: Convert to number
}

function handleRateChange(event) {
  setRate(Number(event.target.value)); // Fix 3: Convert % to decimal (4.25 → 0.0425)
}

function calcMortgage() {
  let result = document.getElementById("output");
  let termElement = document.getElementById('term');
  let term = Number(termElement.value) * 12;
  let monthlyRate = Number(rate) / 12 / 100;              // Fix 4: Divide rate by 12 for monthly
  let factor = Math.pow(1 + monthlyRate, term);  // Fix 5: Use (1 + monthlyRate)
  let mortgage = balance * (monthlyRate * factor) / (factor - 1);
  result.textContent = `$${mortgage.toFixed(2)} is your payment`;  // Fix 6: Format
  console.log(monthlyRate);
}
//Balaance 420000, Rate 3.75, term 30
return (
  <>
    <h1>Mortgage Calculator</h1>
    <input data-testid="balance" type='number' value={balance} onChange={handleBalanceChange}/>
    <input data-testid="rate" type='number' step="0.01" value={rate} onChange={handleRateChange}/>  {/* Fix 7: Display % */}
    <select data-testid="term" id="term">
      <option value="15">15</option>
      <option value="30">30</option>
    </select> 
    <button data-testid="submit" onClick={calcMortgage}>Calculate</button>
    <div data-testid="output" id="output"></div>
  </>
);
}


export default App
