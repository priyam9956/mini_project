import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Calendar as CalendarIcon, Users, Search } from "lucide-react";
import { format } from "date-fns";
import { cn } from "@/lib/utils";
import { useNavigate } from "react-router-dom";
import { toast } from "sonner";

const SearchForm = () => {
  const [date, setDate] = useState<Date>();
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  const [seats, setSeats] = useState("");
  const navigate = useNavigate();

  const handleSearch = () => {
    if (!from || !to || !date || !seats) {
      toast.error("Please fill in all fields");
      return;
    }
    toast.success("Searching for rides...");
    navigate("/rides");
  };

  return (
    <div className="w-full max-w-4xl mx-auto p-6 bg-card rounded-xl shadow-strong border border-border">
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="From"
            value={from}
            onChange={(e) => setFrom(e.target.value)}
            className="pl-10"
          />
        </div>

        <div className="relative">
          <MapPin className="absolute left-3 top-3 h-5 w-5 text-muted-foreground" />
          <Input
            placeholder="To"
            value={to}
            onChange={(e) => setTo(e.target.value)}
            className="pl-10"
          />
        </div>

        <Popover>
          <PopoverTrigger asChild>
            <Button
              variant="outline"
              className={cn(
                "justify-start text-left font-normal",
                !date && "text-muted-foreground"
              )}
            >
              <CalendarIcon className="mr-2 h-4 w-4" />
              {date ? format(date, "PPP") : "Pick a date"}
            </Button>
          </PopoverTrigger>
          <PopoverContent className="w-auto p-0" align="start">
            <Calendar
              mode="single"
              selected={date}
              onSelect={setDate}
              initialFocus
              className="pointer-events-auto"
            />
          </PopoverContent>
        </Popover>

        <Select value={seats} onValueChange={setSeats}>
          <SelectTrigger>
            <Users className="mr-2 h-4 w-4" />
            <SelectValue placeholder="Seats" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="1">1 Seat</SelectItem>
            <SelectItem value="2">2 Seats</SelectItem>
            <SelectItem value="3">3 Seats</SelectItem>
            <SelectItem value="4">4 Seats</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <Button onClick={handleSearch} variant="hero" size="lg" className="w-full mt-4">
        <Search className="mr-2 h-5 w-5" />
        Search Rides
      </Button>
    </div>
  );
};

export default SearchForm;
