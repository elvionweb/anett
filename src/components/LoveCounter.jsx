import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SITE_CONFIG } from "../config";

const units = ["Years", "Months", "Days", "Hours", "Minutes", "Seconds"];
const safeDate = (year, month, day) => new Date(year, month, Math.min(day, new Date(year, month + 1, 0).getDate()));

const getPreciseDifference = (startDate, endDate) => {
  if (endDate < startDate) {
    return ["00", "00", "00", "00", "00", "00"];
  }

  let years = endDate.getFullYear() - startDate.getFullYear();
  let months = endDate.getMonth() - startDate.getMonth();
  let days = endDate.getDate() - startDate.getDate();
  let hours = endDate.getHours() - startDate.getHours();
  let minutes = endDate.getMinutes() - startDate.getMinutes();
  let seconds = endDate.getSeconds() - startDate.getSeconds();

  if (seconds < 0) {
    seconds += 60;
    minutes -= 1;
  }

  if (minutes < 0) {
    minutes += 60;
    hours -= 1;
  }

  if (hours < 0) {
    hours += 24;
    days -= 1;
  }

  if (days < 0) {
    const previousMonth = new Date(endDate.getFullYear(), endDate.getMonth(), 0);
    days += previousMonth.getDate();
    months -= 1;
  }

  if (months < 0) {
    months += 12;
    years -= 1;
  }

  const normalizedStartDay = safeDate(
    startDate.getFullYear() + years,
    startDate.getMonth() + months,
    startDate.getDate()
  );

  if (normalizedStartDay > endDate) {
    months = Math.max(0, months - 1);
    const adjusted = safeDate(
      startDate.getFullYear() + years,
      startDate.getMonth() + months,
      startDate.getDate()
    );
    const msDiff = endDate - adjusted;
    days = Math.floor(msDiff / 86400000);
    hours = Math.floor((msDiff % 86400000) / 3600000);
    minutes = Math.floor((msDiff % 3600000) / 60000);
    seconds = Math.floor((msDiff % 60000) / 1000);
  }

  return [years, months, days, hours, minutes, seconds].map((v) => String(Math.max(0, v)).padStart(2, "0"));
};

export default function LoveCounter() {
  const [vals, setVals] = useState(["00", "00", "00", "00", "00", "00"]);
  useEffect(() => {
    const start = new Date(`${SITE_CONFIG.relationshipStartDate}T00:00:00`);
    const tick = () => {
      setVals(getPreciseDifference(start, new Date()));
    };
    tick();
    const t = setInterval(tick, 1000);
    return () => clearInterval(t);
  }, []);
  return (
    <motion.section className="px-4 py-20" whileInView={{ opacity: 1 }} initial={{ opacity: 0 }} viewport={{ once: true }}>
      <h2 className="text-center font-playfair text-4xl text-gold md:text-5xl">Every Second With You Counts ⏳</h2>
      <div className="mx-auto mt-10 flex max-w-6xl flex-wrap justify-center gap-4">{vals.map((v, i) => <div key={units[i]} className="w-[100px] md:w-[140px] rounded-2xl border border-rosegold bg-romantic-card p-5 text-center shadow-[0_0_16px_rgba(201,112,106,0.35)]"><p className="font-playfair text-3xl md:text-4xl text-gold romantic-glow">{v}</p><p className="mt-2 text-xs uppercase tracking-widest text-offwhite">{units[i]}</p></div>)}</div>
      <p className="mt-6 text-center italic text-offwhite/85">...and every second has been worth it.</p>
    </motion.section>
  );
}