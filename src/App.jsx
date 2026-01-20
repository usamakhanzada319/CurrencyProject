import { useState, useEffect } from "react";
import InputBox from "/src/componenst/InputBox";
import useCurrencyInfo from "./hooks/useCurrencyInfo";

function App() {
  const [amount, setAmount] = useState(1);
  const [from, setFrom] = useState("USD");
  const [to, setTo] = useState("PKR");
  const [convertedAmount, setConvertedAmount] = useState(0);

  const currencyInfo = useCurrencyInfo(from);
  const option = Object.keys(currencyInfo);

  const swap = () => {
    const tampFrom = from;
    const tampTo = to;
    const tampAmount = amount;
    setFrom(tampTo);
    setTo(tampFrom);
    setAmount(convertedAmount);
    setConvertedAmount(tampAmount);
  };

  const convert = () => {
    if (currencyInfo && currencyInfo[to.toUpperCase()]) {
      const result = amount * currencyInfo[to.toUpperCase()];
      if (!isNaN(result)) {
        setConvertedAmount(result);
      }
    }
  };

  useEffect(() => {
    convert();
  }, [from, to, amount, currencyInfo]);

  return (
    <div
      className="w-full h-screen flex flex-wrap justify-center items-center bg-cover bg-no-repeat"
      style={{
        backgroundImage: `url('https://images.unsplash.com/photo-1642790553124-4c56d74c5a65?q=80&w=2070&auto=format&fit=crop')`,
      }}
    >
      <div className="w-full">
        <div className="w-full max-w-md mx-auto border border-gray-300 rounded-2xl p-6 backdrop-blur-md bg-white/40 shadow-2xl">
          <h1 className="text-3xl font-bold text-center text-gray-800 mb-6">
             Currency Converter
          </h1>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              convert();
            }}
          >
            <div className="w-full mb-4">
              <InputBox
                label="From"
                amount={amount}
                currencyOptions={option}
                onCurrencyChange={(currency) => setFrom(currency)}
                selectCurrency={from}
                onAmountChange={(value) => setAmount(value)}
              />
              <p className="text-xs text-gray-600 mt-2 ml-1">
                Selected:{" "}
                <span className="font-semibold">{from.toUpperCase()}</span>
              </p>
            </div>

            <div className="relative w-full h-0.5 my-6">
              <button
                type="button"
                className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 border-2 border-white rounded-full bg-blue-600 text-white p-2 hover:bg-blue-700 transition-all duration-300 shadow-lg hover:scale-110"
                onClick={swap}
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-5 w-5 "
                  viewBox="0 0 20 20"
                  fill="currentColor"
                >
                  <path
                    fillRule="evenodd"
                    d="M10 3a1 1 0 011 1v5h5a1 1 0 110 2h-5v5a1 1 0 11-2 0v-5H4a1 1 0 110-2h5V4a1 1 0 011-1z"
                    clipRule="evenodd"
                  />
                </svg>
              </button>
            </div>

            <div className="w-full mt-4 mb-6">
              <InputBox
                label="To"
                amount={convertedAmount}
                currencyOptions={option}
                onCurrencyChange={(currency) => setTo(currency)}
                selectCurrency={to}
                amountDisabled
              />
              <p className="text-xs text-gray-600 mt-2 ml-1">
                Selected:{""}
                <span className="font-semibold">{to.toUpperCase()}</span>
              </p>
            </div>

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-3 rounded-xl font-semibold text-lg transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1"
            >
              Convert {from.toUpperCase()} to {to.toUpperCase()}
            </button>
          </form>

          {convertedAmount > 0 && (
            <div className="mt-8 p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl border border-green-200 animate-pulse">
              <p className="text-center text-green-800 font-bold text-xl">
                Conversion Result
              </p>
              <p className="text-center text-2xl font-bold text-gray-800 mt-2">
                {amount} {from.toUpperCase()} = {convertedAmount.toFixed(2)}{" "}
                {to.toUpperCase()}
              </p>
              <p className="text-center text-sm text-gray-600 mt-2">
                Rate: 1 {from.toUpperCase()} ={" "}
                {currencyInfo[to.toUpperCase()]?.toFixed(4)} {to.toUpperCase()}
              </p>
            </div>
          )}

          {currencyInfo[to.toUpperCase()] && (
            <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
              <p className="text-center text-blue-700 font-medium">
                Exchange Rate
              </p>
              <p className="text-center text-lg text-blue-800 mt-1">
                1 {from.toUpperCase()} ={" "}
                {currencyInfo[to.toUpperCase()].toFixed(4)} {to.toUpperCase()}
              </p>
              <p className="text-center text-xs text-gray-500 mt-2">
                Real-time rates • Updated just now
              </p>
            </div>
          )}
        </div>

        <div className="text-center mt-6">
          <p className="text-sm text-gray-600">
            Built By Usama • Real-time exchange rates
          </p>
        </div>
      </div>
    </div>
  );
}

export default App;
