import { cryptoData } from "../../data/cryptoData";

function CryptoList() {
  return (
    <div className="bg-black text-white p-8 rounded-3xl">

      <h2 className="text-xl mb-6">Tradable Assets</h2>

      {cryptoData.map((coin) => (
        <div
          key={coin.id}
          className="flex justify-between py-4 border-b border-gray-700"
        >
          <span>{coin.name}</span>

          <span>{coin.price}</span>
        </div>
      ))}

    </div>
  );
}

export default CryptoList;