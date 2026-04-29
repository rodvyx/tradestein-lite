import { useMemo, useState } from "react";
import dayjs from "dayjs";
import { demoTrades } from "../data/demoTrades";

export function useSupabaseTrades() {
  const [syncStatus] = useState("demo");

  const trades = useMemo(() => {
    return demoTrades.reduce((acc, trade) => {
      const dateKey = dayjs(trade.date).format("YYYY-MM-DD");
      if (!acc[dateKey]) acc[dateKey] = [];
      acc[dateKey].push(trade);
      return acc;
    }, {});
  }, []);

  const saveTrade = async () => {
    alert("Demo mode: saving trades is disabled in the public portfolio version.");
  };

  return { trades, saveTrade, syncStatus };
}