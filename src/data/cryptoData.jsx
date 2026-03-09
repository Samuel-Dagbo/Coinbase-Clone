import { FaBitcoin, FaEthereum } from "react-icons/fa";
import { SiTether, SiBinance, SiSolana, SiDogecoin } from "react-icons/si";

// Sparkline data points (last 7 days trend)
const generateSparkline = (trend) => {
  const base = [100, 95, 102, 98, 105, 103, 110];
  return trend === 'up' 
    ? base.map(v => v + Math.random() * 10)
    : base.map(v => v - Math.random() * 10);
};

export const cryptoData = [
  {
    id: "bitcoin",
    name: "Bitcoin",
    symbol: "BTC",
    price: "$97,245.67",
    change: "+1.5%",
    changeValue: 1.5,
    logo: <FaBitcoin />,
    marketCap: "$1.92T",
    volume: "$60.2B",
    description: "Bitcoin is a decentralized digital currency, without a central bank or single administrator, that can be sent from user to user on the peer-to-peer bitcoin network without the need for intermediaries.",
    sparkline: generateSparkline('up'),
    isPositive: true,
  },
  {
    id: "ethereum",
    name: "Ethereum",
    symbol: "ETH",
    price: "$3,142.85",
    change: "+2.1%",
    changeValue: 2.1,
    logo: <FaEthereum />,
    marketCap: "$378.5B",
    volume: "$28.4B",
    description: "Ethereum is a decentralized, open-source blockchain with smart contract functionality. Ether (ETH or Ξ) is the native cryptocurrency of the platform.",
    sparkline: generateSparkline('up'),
    isPositive: true,
  },
  {
    id: "solana",
    name: "Solana",
    symbol: "SOL",
    price: "$236.45",
    change: "+5.8%",
    changeValue: 5.8,
    logo: <SiSolana />,
    marketCap: "$112.3B",
    volume: "$8.7B",
    description: "Solana is a high-performance blockchain supporting builders around the world creating crypto apps.",
    sparkline: generateSparkline('up'),
    isPositive: true,
  },
  {
    id: "tether",
    name: "Tether",
    symbol: "USDT",
    price: "$1.00",
    change: "-0.2%",
    changeValue: -0.2,
    logo: <SiTether />,
    marketCap: "$142.1B",
    volume: "$95.8B",
    description: "Tether (often referred to by its symbol USDT) is a stablecoin that is hosted on the Ethereum and Bitcoin blockchains, among others. Its tokens are issued by the Hong Kong company Tether Limited.",
    sparkline: generateSparkline('down'),
    isPositive: false,
  },
  {
    id: "bnb",
    name: "BNB",
    symbol: "BNB",
    price: "$712.34",
    change: "+0.8%",
    changeValue: 0.8,
    logo: <SiBinance />,
    marketCap: "$106.8B",
    volume: "$4.2B",
    description: "Binance Coin (BNB) is a cryptocurrency that can be used to trade and pay fees on the Binance cryptocurrency exchange. The Binance exchange is the largest cryptocurrency exchange in the world as of January 2018, facilitating more than 1.4 million transactions per second.",
    sparkline: generateSparkline('up'),
    isPositive: true,
  },
  {
    id: "dogecoin",
    name: "Dogecoin",
    symbol: "DOGE",
    price: "$0.3845",
    change: "+3.2%",
    changeValue: 3.2,
    logo: <SiDogecoin />,
    marketCap: "$56.7B",
    volume: "$3.8B",
    description: "Dogecoin is a cryptocurrency created by software engineers Billy Markus and Jackson Palmer, who decided to create a payment system as a joke, making fun of the wild speculation in cryptocurrencies at the time.",
    sparkline: generateSparkline('up'),
    isPositive: true,
  },
];

// Get trending coins (top gainers)
export const trendingCoins = [...cryptoData]
  .sort((a, b) => b.changeValue - a.changeValue)
  .slice(0, 4);

