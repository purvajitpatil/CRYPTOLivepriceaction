const btc = document.getElementById("btc");
const eth = document.getElementById("eth");
const doge = document.getElementById("doge");

const usd = (n) => `$${n.toLocaleString("en-US", { maximumFractionDigits: n < 1 ? 4 : 2 })}`;

async function fetchPrices() {
    try {
        const res = await fetch(
            "https://api.coingecko.com/api/v3/simple/price?ids=bitcoin,ethereum,dogecoin&vs_currencies=usd"
        );

        if (!res.ok) throw new Error("API error");

        const data = await res.json();

        btc.textContent = usd(data.bitcoin.usd);
        eth.textContent = usd(data.ethereum.usd);
        doge.textContent = usd(data.dogecoin.usd);
    } catch {
        btc.textContent = "—";
        eth.textContent = "—";
        doge.textContent = "—";
    }
}

fetchPrices();
setInterval(fetchPrices, 30000);
