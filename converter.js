const BASE_URL = "https://api.exchangerate-api.com/v4/latest/";
const dropdowns = document.querySelectorAll(".dropdown select");
const btn = document.querySelector("form button");
const fromcurr = document.querySelector(".from select");
const tocurr = document.querySelector(".to select");
const msg = document.querySelector(".msg");
let amountInput = document.querySelector(".amount input");

amountInput.addEventListener("input", () => {
    updateExchangeRate();
});


for(let select of dropdowns){
    for (currCode in countryList) {
    let newOption = document.createElement("option");
    newOption.innerText = currCode;
    newOption.value = currCode;
    if(select.name === "from" && currCode === "USD"){
        newOption.selected = "selected";
    }
    else if(select.name === "to" && currCode === "INR"){
        newOption.selected = "selected";
    }
    select.append(newOption);
}

select.addEventListener("change",(evt) =>{
    updateFlag(evt.target);
    updateExchangeRate(); 
});
}
const updateExchangeRate = async () =>{
   let amount = document.querySelector(".amount input");
   let amtVal = amount.value;
   if(amtVal === "" || amtVal<1){
    amtVal = 1;
    amount.value = "1";
   }
   //console.log(fromcurr.value,tocurr.value);
   const URL = `https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${fromcurr.value.toLowerCase()}.json`;
   let response = await fetch(URL);
   let data = await response.json();
   let rate = data[fromcurr.value.toLowerCase()][tocurr.value.toLowerCase()];

   let finalAmount = amtVal * rate;
   msg.innerText = `${amtVal} ${fromcurr.value} = ${finalAmount} ${tocurr.value}`;
}
// for flag

const updateFlag = (element) =>{
    let currCode = element.value;
    let countryCode = countryList[currCode];
    let newSrc = `https://flagsapi.com/${countryCode}/flat/64.png`;
    let img = element.parentElement.querySelector("img");
    img.src = newSrc;
};

btn.addEventListener("click", (evt) => {
   evt.preventDefault(); // agar isse hataya toh pg refresh krta dikhe ga 
   updateExchangeRate();
});

window.addEventListener("load",() => {
    updateExchangeRate();
})
