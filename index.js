
    function add(num1, num2){
      return num1 + num2;
    };

    function subtract(num1, num2){
      return num1 - num2;
    };

    function divide(num1, num2){
      return num1 / num2;
    };
    
    function multiply(num1, num2){
      return num1 * num2;
    };

   let firstinput = "";
   let secondinput = "";
   let operator = "";
    let justcalculated = false;

    function operate(operator, num1, num2){
      return operator(num1, num2);
    };
    let result = "";
const results = document.querySelector(".results");
    function populate(num) {
      if(justcalculated === true){
       firstinput = "";
        results.textContent = "";
        justcalculated = false;
      }
      result = num.target.textContent;
      if(result === "."){
        if(results.textContent.includes(".")){
          return;
        }if(results.textContent === ""){
          results.textContent = "0.";
        }else(results.textContent += ".")
      }else(
      results.textContent += result
    )
    };
    const number = document.querySelectorAll(".number");
    number.forEach(num => {num.addEventListener("click", populate)});
    
    const operatorbtn = document.querySelectorAll(".operator");
    operatorbtn.forEach((btn) => btn.addEventListener("click", (btn) => {
       let operatorsymbol = btn.target.textContent;
        let operatorfunction;

        if(operatorsymbol === "+"){
            operatorfunction = add;
        } else if (operatorsymbol === "-"){
            operatorfunction = subtract;
        }else if(operatorsymbol === "/"){
            operatorfunction = divide;
        }
        else if(operatorsymbol === "*"){
            operatorfunction = multiply;
        }

        operatorclick(operatorfunction)
      }
     ));

     function operatorclick(newoperator) { 
      if(firstinput !== "" && operator !== "" && results.textContent !== ""){
      num1 = parseFloat(firstinput);
      num2 = parseFloat(results.textContent);
      if(num2 === 0 && operator === divide){
         alert("Sorry can't divide by zero")
        clear();
         return
      }
      result = operate(operator, num1, num2);
      let cleanedresult;
      if(result % 1 !== 0){
        cleanedresult = result.toFixed(2);
      }else(cleanedresult = result.toString());

     results.textContent = cleanedresult;
      
      }
          firstinput = results.textContent;
          operator  = newoperator;
          results.textContent = "";
           justcalculated = false;
        }

   

     function getsecondinput(){
      secondinput = results.textContent
      num1 = parseFloat(firstinput);
      num2 = parseFloat(secondinput);
      if(num2 === 0 && operator === divide){
         alert("Sorry can't divide by zero");
       clear();
         return;
      }
      result = operate(operator, num1, num2);
      let cleanedresult;
      if(result % 1 !== 0) {
        cleanedresult = result.toFixed(2);
      }else(cleanedresult = result.toString());
      
      results.textContent = cleanedresult;
      firstinput = "";
      secondinput = "";
      operator = "";
      justcalculated = true;
     };

    const equal = document.querySelector(".equal");
    equal.addEventListener("click", getsecondinput)

    const clearbtn = document.querySelector(".clear");
    clearbtn.addEventListener("click", clear)
    function clear() {
      results.textContent = "",
      firstinput = "";
      secondinput = "";
      operator = "";
      justcalculated = false;
    };
