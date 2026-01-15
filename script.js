const ammount = document.getElementById("ammount");
const firstSelector = document.getElementById("firstCurencySelector");
const secondSelector = document.getElementById("secondCurencySelector");
const result = document.getElementById("result");

const baseRates = {
EUR: { EUR: 1.00, GBP: 0.86, USD: 1.09, CHF: 1.06, SEK: 11.45 },
GBP: { EUR: 1.16, GBP: 1.00, USD: 1.27, CHF: 1.23, SEK: 13.30 },
USD: { EUR: 0.92, GBP: 0.79, USD: 1.00, CHF: 0.97, SEK:10.48 },
CHF: { EUR: 0.94, GBP: 0.81, USD: 1.03, CHF: 1.00, SEK:10.80 },
SEK: { EUR: 0.087, GBP: 0.075, USD: 0.095, CHF: 0.093, SEK: 1.00 }
};

ammount.addEventListener("keyup", function() {
    fromAmmount = ammount.value;
    toAmmount = (baseRates[firstSelector.value][secondSelector] * ammount.value);
    result.innerText = "Result: " + fromAmmount + firstSelector.value + " = " + toAmmount + secondSelector.value;
    // switch(firstSelector){
    //     case "EUR":
    //         (baseRates.EUR * ammount) * baseRates[secondSelector];
    //         break;
    //     case "GBP":
    //         (baseRates.GBP * ammount) * baseRates[secondSelector];
    //         break;
    //     case "USD":
    //         (baseRates.USD * ammount) * baseRates[secondSelector];
    //         break;
    //     case "CHF":
    //         (baseRates.CHF * ammount) * baseRates[secondSelector];
    //         break;
    //     case "SEK":
    //         (baseRates.SEK * ammount) * baseRates[secondSelector];
    //         break;
    // }
});