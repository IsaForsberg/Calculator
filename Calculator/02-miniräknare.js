 window.onload = function() {
  const savedCalc = localStorage.getItem("lastCalculation");
  if (savedCalc) {
    calculation = savedCalc;
    document.getElementById("display").textContent = calculation;
    }
  };
 
 
 let calculation = "";

    function laggTill(value) {
      calculation += value;
      document.getElementById("display").textContent = calculation;
    }

    function calculate() {
      try {
        calculation = eval(calculation).toString();
        document.getElementById("display").textContent = calculation;
      } catch {
        document.getElementById("display").textContent = "Error";
        calculation = "";
      }
    }

    function reset() {
      calculation = "";
      document.getElementById("display").textContent = "";
    

    localStorage.removeItem("lastCalculation");
    }