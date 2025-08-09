    async function convertCurrency() {
     const amount = document.getElementById("amount").value;
     const fromCurrency = document.getElementById("from-currency").value ;
     const toCurrency = document.getElementById("to-currency").value ;

     if(!amount || amount <=0){
        alert ("Please enter a valid amount.");
        return ;
     }
     try {
   const url = `https://open.er-api.com/v6/latest/${fromCurrency}`;

        const res = await fetch(url);
        const data = await res.json();

        const rate = data.rates[toCurrency];
        const convertedAmount = (amount*rate).toFixed(2);

        document.getElementById("result").textContent = `Result : ${amount} ${fromCurrency} = ${convertedAmount} ${toCurrency}`;
     }
     catch(error){
        console.error("Error:",error);
        document.getElementById("result").textContent = "Something went wrong. Try again later.";
     }
}




