const textbox = document.getElementById("textbox");
const toFahrenheit = document.getElementById("tofahrenheit");
const toCelsius = document.getElementById("tocelsius");
const result = document.getElementById("result");
let temp;

function convert(){
    if(tofahrenheit.checked){
        temp=Number(textbox.value);
        temp = (temp * 9/5) + 32;
        result.textContent = temp+"°F";
    }
    else if(tocelsius.checked){
        temp=Number(textbox.value);
        temp = 5/9 * (temp - 32);
        result.textContent = temp+"°C";
    }
    else{
        result.textContent = "Please select a unit";
    }

}