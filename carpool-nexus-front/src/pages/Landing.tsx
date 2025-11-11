import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import SearchForm from "@/components/SearchForm";
import { Car, Users, Leaf, DollarSign, Shield, Clock } from "lucide-react";
import heroImage from "@/assets/hero-carpooling.jpg";

const Landing = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section 
        className="relative h-[600px] flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: `linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url(${heroImage})` }}
      >
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold text-white mb-4">
            Travel Green, Save Money
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
            Share rides, reduce carbon footprint, and make new connections on your daily commute
          </p>
          
          <div className="flex gap-4 justify-center mb-12">
            <Link to="/dashboard">
              <Button variant="hero" size="lg">
                <Car className="mr-2" />
                Post a Ride
              </Button>
            </Link>
            <Link to="/rides">
              <Button variant="accent" size="lg">
                <Users className="mr-2" />
                Find a Ride
              </Button>
            </Link>
          </div>

          <SearchForm />
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-4">How Green Wheels Works</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Simple, safe, and sustainable carpooling in three easy steps
          </p>

          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mb-4 shadow-medium">
                <Car className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">1. Post Your Ride</h3>
              <p className="text-muted-foreground">
                Share your journey details, available seats, and set your price
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mb-4 shadow-medium">
                <Users className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">2. Book a Ride</h3>
              <p className="text-muted-foreground">
                Find rides going your way and reserve your seat instantly
              </p>
            </div>

            <div className="text-center">
              <div className="mx-auto w-16 h-16 bg-gradient-hero rounded-full flex items-center justify-center mb-4 shadow-medium">
                <Leaf className="h-8 w-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-2">3. Travel Together</h3>
              <p className="text-muted-foreground">
                Save money, reduce emissions, and enjoy the journey
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <h2 className="text-4xl font-bold text-center mb-12">Why Choose Green Wheels?</h2>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
            <div className="p-6 rounded-lg bg-card border border-border shadow-soft hover:shadow-medium transition-shadow">
              <DollarSign className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Save Money</h3>
              <p className="text-muted-foreground">
                Split fuel costs and reduce your travel expenses significantly
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border shadow-soft hover:shadow-medium transition-shadow">
              <Leaf className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Eco-Friendly</h3>
              <p className="text-muted-foreground">
                Reduce carbon emissions and contribute to a cleaner environment
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border shadow-soft hover:shadow-medium transition-shadow">
              <Shield className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Safe & Verified</h3>
              <p className="text-muted-foreground">
                All users are verified with ratings and reviews for safety
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border shadow-soft hover:shadow-medium transition-shadow">
              <Clock className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Real-Time Tracking</h3>
              <p className="text-muted-foreground">
                Track your ride in real-time and share location with family
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border shadow-soft hover:shadow-medium transition-shadow">
              <Users className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Build Community</h3>
              <p className="text-muted-foreground">
                Meet new people and make your commute more enjoyable
              </p>
            </div>

            <div className="p-6 rounded-lg bg-card border border-border shadow-soft hover:shadow-medium transition-shadow">
              <Car className="h-10 w-10 text-primary mb-3" />
              <h3 className="text-lg font-semibold mb-2">Easy to Use</h3>
              <p className="text-muted-foreground">
                Simple interface to post or find rides in just a few clicks
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-hero">
        <div className="container mx-auto px-4 text-center">
          <h2 className="text-4xl font-bold text-white mb-4">
            Ready to Start Your Green Journey?
          </h2>
          <p className="text-xl text-white/90 mb-8">
            Join thousands of users already saving money and the planet
          </p>
          <Link to="/auth">
            <Button variant="accent" size="lg">
              Sign Up Now
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8">
        <div className="container mx-auto px-4 text-center">
          <p>&copy; 2025 Green Wheels. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Landing;
