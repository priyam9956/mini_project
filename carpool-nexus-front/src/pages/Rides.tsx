import RideCard from "@/components/RideCard";
import SearchForm from "@/components/SearchForm";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Filter } from "lucide-react";
import React, { useEffect, useState } from "react";

const Rides = () => {
  const [availableRides, setAvailableRides] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const load = async () => {
      try {
        const apiBase = (import.meta as any).env.VITE_FIREBASE_API_URL || "http://localhost:4000";
        const resp = await fetch(`${apiBase}/rides/all`, { credentials: "include" });
        if (!resp.ok) throw new Error("Failed to fetch rides");
        const data = await resp.json();
        setAvailableRides(data);
      } catch (e: any) {
        setError(e.message || "Error fetching rides");
      } finally {
        setLoading(false);
      }
    };
    load();
  }, []);

  return (
    <div className="min-h-screen bg-secondary/20">
      <div className="bg-gradient-hero py-8">
        <div className="container mx-auto px-4">
          <h1 className="text-4xl font-bold text-white text-center mb-6">Find Your Perfect Ride</h1>
          <SearchForm />
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Available Rides</h2>
          <div className="flex items-center gap-2">
            <Filter className="h-5 w-5 text-muted-foreground" />
            <Select defaultValue="date">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="date">Date</SelectItem>
                <SelectItem value="price-low">Price: Low to High</SelectItem>
                <SelectItem value="price-high">Price: High to Low</SelectItem>
                <SelectItem value="rating">Rating</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {loading && <div>Loading rides...</div>}
        {error && <div className="text-red-500">{error}</div>}
        {!loading && !error && (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {availableRides.map((ride, index) => (
              <RideCard
                key={ride.id || index}
                from={ride.from}
                to={ride.to}
                date={ride.date}
                time={ride.time}
                seats={ride.seats}
                fare={ride.price}
                driverName={ride.driverId?.slice(0, 6) || "Driver"}
                rating={4.8}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Rides;
