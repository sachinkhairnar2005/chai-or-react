import { useEffect, useState } from "react";

function useCurrencyInfo(currency) {
  const [data, setData] = useState({});

  useEffect(() => {
    if (!currency) return;

    const fetchData = async () => {
      try {
        const url = `https://api.exchangerate.host/latest?base=${currency}`;
        const response = await fetch(url);

        if (!response.ok) {
          throw new Error(`Failed to fetch currency data: ${response.status}`);
        }

        const json = await response.json();
        setData(json.rates || {}); // ✅ store rates
        console.log("Fetched data:", json.rates);
      } catch (error) {
        console.error("Error fetching currency data:", error);
      }
    };

    fetchData();
  }, [currency]);

  return data;
}

export default useCurrencyInfo;
