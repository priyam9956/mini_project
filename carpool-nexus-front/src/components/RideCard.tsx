import { Button } from "@/components/ui/button";
import { Card, CardContent, CardFooter } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MapPin, Calendar, Users, DollarSign, Star } from "lucide-react";
import { toast } from "sonner";

interface RideCardProps {
  from: string;
  to: string;
  date: string;
  time: string;
  driverName: string;
  seats: number;
  fare: number;
  rating?: number;
}

const RideCard = ({ from, to, date, time, driverName, seats, fare, rating = 4.5 }: RideCardProps) => {
  const handleBookRide = () => {
    toast.success(`Booking ride from ${from} to ${to}`);
  };

  return (
    <Card className="hover:shadow-medium transition-shadow border-border">
      <CardContent className="pt-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center gap-3">
            <Avatar className="h-12 w-12 border-2 border-primary">
              <AvatarFallback className="bg-gradient-hero text-white font-semibold">
                {driverName.split(" ").map(n => n[0]).join("")}
              </AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold text-foreground">{driverName}</p>
              <div className="flex items-center gap-1 text-sm text-muted-foreground">
                <Star className="h-3 w-3 fill-accent text-accent" />
                <span>{rating}</span>
              </div>
            </div>
          </div>
          <div className="text-right">
            <p className="text-2xl font-bold text-primary">${fare}</p>
            <p className="text-xs text-muted-foreground">per seat</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex items-center gap-2 text-sm">
            <MapPin className="h-4 w-4 text-primary" />
            <span className="font-medium">{from}</span>
            <span className="text-muted-foreground">→</span>
            <span className="font-medium">{to}</span>
          </div>

          <div className="flex items-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-1">
              <Calendar className="h-4 w-4" />
              <span>{date}</span>
            </div>
            <div className="flex items-center gap-1">
              <Users className="h-4 w-4" />
              <span>{seats} seats left</span>
            </div>
          </div>
        </div>
      </CardContent>

      <CardFooter>
        <Button onClick={handleBookRide} variant="default" className="w-full">
          Book This Ride
        </Button>
      </CardFooter>
    </Card>
  );
};

export default RideCard;
