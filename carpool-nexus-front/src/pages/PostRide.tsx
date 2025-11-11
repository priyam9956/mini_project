import React, { useState } from "react";

const PostRide: React.FC = () => {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [seats, setSeats] = useState<number>(1);
  const [price, setPrice] = useState<number>(0);
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      const apiBase = (import.meta as any).env.VITE_FIREBASE_API_URL || "http://localhost:4000";
      const token = localStorage.getItem("token");
      const resp = await fetch(`${apiBase}/rides/create`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(token ? { Authorization: `Bearer ${token}` } : {}),
        },
        body: JSON.stringify({ from, to, date, time, seats, price }),
        credentials: "include",
      });
      if (!resp.ok) {
        const err = await resp.json().catch(() => ({}));
        throw new Error(err.message || "Failed to post ride");
      }
      alert("Ride posted ✅");
      setFrom("");
      setTo("");
      setDate("");
      setTime("");
      setSeats(1);
      setPrice(0);
    } catch (e: any) {
      alert(e.message || "Error posting ride");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8 max-w-xl">
      <h1 className="text-2xl font-bold mb-6">Post a Ride</h1>
      <form onSubmit={submit} className="grid gap-4">
        <input className="border p-2" placeholder="From" value={from} onChange={(e) => setFrom(e.target.value)} />
        <input className="border p-2" placeholder="To" value={to} onChange={(e) => setTo(e.target.value)} />
        <input className="border p-2" placeholder="Date (YYYY-MM-DD)" value={date} onChange={(e) => setDate(e.target.value)} />
        <input className="border p-2" placeholder="Time (HH:mm)" value={time} onChange={(e) => setTime(e.target.value)} />
        <input className="border p-2" type="number" min={1} placeholder="Seats" value={seats} onChange={(e) => setSeats(parseInt(e.target.value || "1", 10))} />
        <input className="border p-2" type="number" step="0.01" min={0} placeholder="Price" value={price} onChange={(e) => setPrice(parseFloat(e.target.value || "0"))} />
        <button className="bg-primary text-white px-4 py-2" type="submit" disabled={loading}>{loading ? "Posting..." : "Post Ride"}</button>
      </form>
    </div>
  );
};

export default PostRide;
