import React, { useId } from "react";

function InputBox({
  label,
  amount,
  onAmountChange,
  onCurrencyChange,
  currencyOptions = [],
  selectCurrency = "PKR",
  amountDisabled = false,
  currencyDisabled = false,
  className = "",
}) {
  const amountInputId = useId();
  return (
    <div
      className={`bg-white/80 p-4 rounded-xl text-sm flex border border-gray-200 shadow-sm hover:shadow-md transition-shadow ${className}`}
    >
      <div className="w-1/2">
        <label
          htmlFor={amountInputId}
          className="text-gray-600 font-medium mb-2 inline-block"
        >
          {label}
        </label>
        <input
          id={amountInputId}
          className="outline-none w-full bg-transparent py-2 text-lg font-semibold text-gray-800 placeholder-gray-400"
          type="number"
          placeholder="0.00"
          disabled={amountDisabled}
          value={amount}
          onChange={(e) =>
            onAmountChange && onAmountChange(Number(e.target.value))
          }
          min="0"
          step="0.01"
        />
      </div>
      <div className="w-1/2 flex flex-wrap justify-end text-right">
        <p className="text-gray-600 font-medium mb-2 w-full">Currency</p>
        <select
          className="rounded-lg px-3 py-2 bg-gray-50 cursor-pointer outline-none border border-gray-300 hover:border-blue-400 transition-colors text-gray-700 font-medium"
          value={selectCurrency}
          disabled={currencyDisabled}
          onChange={(e) => onCurrencyChange && onCurrencyChange(e.target.value)}
        >
          {currencyOptions.map((currency) => (
            <option key={currency} value={currency}>
              {currency.toUpperCase()}
            </option>
          ))}
        </select>
      </div>
    </div>
  );
}

export default InputBox;
