import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { MapPin, Share2, Phone, MessageCircle, Navigation } from "lucide-react";
import { toast } from "sonner";

const TrackRide = () => {
  const [position, setPosition] = useState({ lat: 40.7128, lng: -74.006 });

  // Simulate moving marker
  useEffect(() => {
    const interval = setInterval(() => {
      setPosition(prev => ({
        lat: prev.lat + (Math.random() - 0.5) * 0.001,
        lng: prev.lng + (Math.random() - 0.5) * 0.001,
      }));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const handleShareLocation = () => {
    const shareUrl = `${window.location.origin}/track/${Math.random().toString(36).substr(2, 9)}`;
    navigator.clipboard.writeText(shareUrl);
    toast.success("Tracking link copied to clipboard!");
  };

  // Dummy ride data
  const currentRide = {
    driverName: "John Smith",
    from: "New York",
    to: "Boston",
    vehicleType: "Sedan",
    licensePlate: "ABC 1234",
    eta: "2h 15min",
  };

  return (
    <div className="min-h-screen bg-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-6">Track Your Ride</h1>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Map Section */}
          <div className="lg:col-span-2">
            <Card className="shadow-medium overflow-hidden">
              <div className="relative h-[500px] bg-muted">
                {/* Placeholder for map - In production, integrate Mapbox or Leaflet */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-primary/20 to-secondary/40">
                  <div className="text-center p-8">
                    <Navigation className="h-16 w-16 text-primary mx-auto mb-4 animate-pulse" />
                    <p className="text-lg font-semibold text-foreground mb-2">Live Tracking Active</p>
                    <p className="text-muted-foreground">
                      Current Position: {position.lat.toFixed(4)}, {position.lng.toFixed(4)}
                    </p>
                    <p className="text-sm text-muted-foreground mt-4">
                      Map integration placeholder - Connect Mapbox or Leaflet for live tracking
                    </p>
                  </div>
                </div>

                {/* Animated marker indicator */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                  <div className="relative">
                    <MapPin className="h-12 w-12 text-destructive animate-bounce" />
                    <div className="absolute inset-0 h-12 w-12 rounded-full bg-destructive/30 animate-ping" />
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Ride Details Section */}
          <div className="space-y-6">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Current Ride</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3 pb-4 border-b">
                  <Avatar className="h-16 w-16 border-2 border-primary">
                    <AvatarFallback className="bg-gradient-hero text-white text-lg font-semibold">
                      {currentRide.driverName.split(" ").map(n => n[0]).join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="font-semibold text-lg">{currentRide.driverName}</p>
                    <p className="text-sm text-muted-foreground">{currentRide.vehicleType}</p>
                    <p className="text-sm text-muted-foreground">{currentRide.licensePlate}</p>
                  </div>
                </div>

                <div className="space-y-3">
                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-primary mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">From</p>
                      <p className="font-medium">{currentRide.from}</p>
                    </div>
                  </div>

                  <div className="flex items-start gap-2">
                    <MapPin className="h-5 w-5 text-destructive mt-0.5" />
                    <div>
                      <p className="text-sm text-muted-foreground">To</p>
                      <p className="font-medium">{currentRide.to}</p>
                    </div>
                  </div>

                  <div className="bg-secondary/50 rounded-lg p-3">
                    <p className="text-sm text-muted-foreground mb-1">Estimated Time</p>
                    <p className="text-2xl font-bold text-primary">{currentRide.eta}</p>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 pt-4">
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4 mr-2" />
                    Call
                  </Button>
                  <Button variant="outline" size="sm">
                    <MessageCircle className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Share Location</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground mb-4">
                  Share your live location with family and friends for added safety
                </p>
                <Button onClick={handleShareLocation} variant="default" className="w-full">
                  <Share2 className="h-4 w-4 mr-2" />
                  Copy Tracking Link
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TrackRide;
