const usdFormatter = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

export const formatUsd = (amount) => {
  if (amount === undefined || amount === null) return "";

  const value =
    typeof amount === "number"
      ? amount
      : parseFloat(String(amount).replace(/[^0-9.-]+/g, ""));

  if (Number.isNaN(value)) return String(amount);

  return usdFormatter.format(value);
};
