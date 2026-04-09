import Navbar from "../components/layout/Navbar";
import Footer from "../components/layout/Footer";

const markets = [
  { asset: "Bitcoin", symbol: "BTC", price: "$63,200", change: "+2.3%" },
  { asset: "Ethereum", symbol: "ETH", price: "$3,140", change: "+1.5%" },
  { asset: "Solana", symbol: "SOL", price: "$142", change: "+4.2%" },
  { asset: "Ripple", symbol: "XRP", price: "$0.62", change: "-1.1%" },
  { asset: "Gold", symbol: "XAU", price: "$2,310", change: "+0.7%" },
  { asset: "EUR/USD", symbol: "EURUSD", price: "1.092", change: "+0.3%" },
];


const Markets = () => {
  return (
    <>
      <Navbar />

      <section className="py-28 bg-gradient-to-r from-purple-900 to-purple-700 text-white text-center">
        <h1 className="text-5xl font-bold">
          Global <span className="text-yellow-400">Markets</span>
        </h1>

        <p className="mt-6 max-w-2xl mx-auto text-purple-200">
          Trade cryptocurrencies, forex, stocks and commodities on the MOHXWIN platform.
        </p>
      </section>

      <section className="py-24 bg-gray-50">
        <div className="max-w-6xl mx-auto px-6">

          <div className="bg-white shadow rounded-xl overflow-hidden">

            <table className="w-full text-left">

              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-4">Asset</th>
                  <th className="p-4">Symbol</th>
                  <th className="p-4">Price</th>
                  <th className="p-4">24h Change</th>
                </tr>
              </thead>

              <tbody>

                {markets.map((item, i) => (
                  <tr key={i} className="border-t">

                    <td className="p-4 font-semibold">{item.asset}</td>

                    <td className="p-4">{item.symbol}</td>

                    <td className="p-4">{item.price}</td>

                    <td className={`p-4 ${
                      item.change.includes("+")
                        ? "text-green-500"
                        : "text-red-500"
                    }`}>
                      {item.change}
                    </td>

                  </tr>
                ))}

              </tbody>

            </table>

          </div>

        </div>
      </section>

      <Footer />
    </>
  );
};

export default Markets;