import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Users, Car, AlertCircle, TrendingUp } from "lucide-react";

const Admin = () => {
  // Dummy data
  const stats = [
    { title: "Total Users", value: "2,345", icon: Users, change: "+12%" },
    { title: "Active Rides", value: "156", icon: Car, change: "+8%" },
    { title: "Complaints", value: "12", icon: AlertCircle, change: "-5%" },
    { title: "Revenue", value: "$45,231", icon: TrendingUp, change: "+23%" },
  ];

  const users = [
    { id: 1, name: "John Smith", email: "john@example.com", phone: "+1234567890", joined: "2024-11-15", status: "Active" },
    { id: 2, name: "Sarah Johnson", email: "sarah@example.com", phone: "+1234567891", joined: "2024-12-01", status: "Active" },
    { id: 3, name: "Mike Davis", email: "mike@example.com", phone: "+1234567892", joined: "2024-10-20", status: "Suspended" },
  ];

  const rides = [
    { id: 1, driver: "John Smith", from: "New York", to: "Boston", date: "2025-01-15", seats: 3, fare: 25, status: "Active" },
    { id: 2, driver: "Sarah Johnson", from: "San Francisco", to: "Los Angeles", date: "2025-01-16", seats: 2, fare: 40, status: "Completed" },
    { id: 3, driver: "Mike Davis", from: "Chicago", to: "Detroit", date: "2025-01-17", seats: 4, fare: 30, status: "Cancelled" },
  ];

  const complaints = [
    { id: 1, user: "Emily Brown", ride: "NY → Boston", issue: "Driver was late", date: "2025-01-10", status: "Resolved" },
    { id: 2, user: "David Wilson", ride: "SF → LA", issue: "Payment issue", date: "2025-01-12", status: "Pending" },
    { id: 3, user: "Lisa Anderson", ride: "Chicago → Detroit", issue: "Unsafe driving", date: "2025-01-13", status: "Under Review" },
  ];

  return (
    <div className="min-h-screen bg-secondary/20">
      <div className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2">Admin Dashboard</h1>
          <p className="text-muted-foreground">Manage platform users, rides, and complaints</p>
        </div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {stats.map((stat, index) => (
            <Card key={index} className="shadow-medium">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between mb-2">
                  <stat.icon className="h-8 w-8 text-primary" />
                  <Badge variant={stat.change.startsWith("+") ? "default" : "secondary"}>
                    {stat.change}
                  </Badge>
                </div>
                <p className="text-3xl font-bold">{stat.value}</p>
                <p className="text-sm text-muted-foreground">{stat.title}</p>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Data Tables */}
        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3 max-w-2xl">
            <TabsTrigger value="users">Users</TabsTrigger>
            <TabsTrigger value="rides">All Rides</TabsTrigger>
            <TabsTrigger value="complaints">Complaints</TabsTrigger>
          </TabsList>

          <TabsContent value="users">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Registered Users</CardTitle>
                <CardDescription>Manage all platform users</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Name</TableHead>
                      <TableHead>Email</TableHead>
                      <TableHead>Phone</TableHead>
                      <TableHead>Joined</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {users.map((user) => (
                      <TableRow key={user.id}>
                        <TableCell className="font-medium">{user.id}</TableCell>
                        <TableCell>{user.name}</TableCell>
                        <TableCell>{user.email}</TableCell>
                        <TableCell>{user.phone}</TableCell>
                        <TableCell>{user.joined}</TableCell>
                        <TableCell>
                          <Badge variant={user.status === "Active" ? "default" : "destructive"}>
                            {user.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="rides">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>All Posted Rides</CardTitle>
                <CardDescription>Monitor all rides on the platform</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>Driver</TableHead>
                      <TableHead>Route</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Seats</TableHead>
                      <TableHead>Fare</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {rides.map((ride) => (
                      <TableRow key={ride.id}>
                        <TableCell className="font-medium">{ride.id}</TableCell>
                        <TableCell>{ride.driver}</TableCell>
                        <TableCell>{ride.from} → {ride.to}</TableCell>
                        <TableCell>{ride.date}</TableCell>
                        <TableCell>{ride.seats}</TableCell>
                        <TableCell>${ride.fare}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              ride.status === "Active" ? "default" : 
                              ride.status === "Completed" ? "secondary" : 
                              "destructive"
                            }
                          >
                            {ride.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="complaints">
            <Card className="shadow-medium">
              <CardHeader>
                <CardTitle>Complaints & Reports</CardTitle>
                <CardDescription>Review and resolve user complaints</CardDescription>
              </CardHeader>
              <CardContent>
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>ID</TableHead>
                      <TableHead>User</TableHead>
                      <TableHead>Ride</TableHead>
                      <TableHead>Issue</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Status</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {complaints.map((complaint) => (
                      <TableRow key={complaint.id}>
                        <TableCell className="font-medium">{complaint.id}</TableCell>
                        <TableCell>{complaint.user}</TableCell>
                        <TableCell>{complaint.ride}</TableCell>
                        <TableCell>{complaint.issue}</TableCell>
                        <TableCell>{complaint.date}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={
                              complaint.status === "Resolved" ? "default" : 
                              complaint.status === "Pending" ? "secondary" : 
                              "outline"
                            }
                          >
                            {complaint.status}
                          </Badge>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
};

export default Admin;
