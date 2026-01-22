function convertor() {
    const input = require("sync-input");

    const currencies = {
        USD: 1.0,
        EUR: 0.85,
        GBP: 0.75,
        JPY: 110.0,
        AUD: 1.35
    };

    console.log("Welcome to currency converter!");
    console.log("");
    console.log('Available currencies');
    
    // Show available currencies
    for (let currency in currencies) {
        console.log(currency);
    }
    
    console.log("");
    
    // Get the currency to convert from
    console.log("From:");
    const from = input().toUpperCase();
    
    // Get the currency to convert to
    console.log("To:");
    const to = input().toUpperCase();
    
    // Get the amount
    console.log("Amount:");
    const amount = Number(input());
    
    // Check if currencies are valid
    if (!currencies[from] || !currencies[to]) {
        console.log("Error: Unknown currency");
        return;
    }
    
    // Calculate conversion
    const fromRate = currencies[from];
    const toRate = currencies[to];
    const result = (amount / fromRate) * toRate;
    
    // Show result
    console.log(`Result: ${amount} ${from} = ${result.toFixed(2)} ${to}`);
}

convertor();