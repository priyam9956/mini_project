import { Router } from "express";
import { prisma } from "../utils/prisma";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";

export const ridesRouter = Router();

ridesRouter.get("/", async (req, res) => {
  const { origin, destination, date } = req.query as { origin?: string; destination?: string; date?: string };
  const where: any = {};
  if (origin) where.origin = { contains: origin, mode: "insensitive" };
  if (destination) where.destination = { contains: destination, mode: "insensitive" };
  if (date) {
    const d = new Date(date);
    const next = new Date(d);
    next.setDate(d.getDate() + 1);
    where.departureTime = { gte: d, lt: next };
  }
  const rides = await prisma.ride.findMany({
    where,
    include: { driver: { select: { id: true, name: true } } },
    orderBy: { departureTime: "asc" },
  });
  res.json(rides);
});

// Simple create/all endpoints for posting and listing rides
const simpleCreateSchema = z.object({
  from: z.string().min(1),
  to: z.string().min(1),
  date: z.string().min(1),
  time: z.string().min(1),
  seats: z.number().int().min(1),
  price: z.number().min(0),
});

ridesRouter.post("/create", requireAuth, async (req: AuthRequest, res) => {
  const parsed = simpleCreateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid input", issues: parsed.error.issues });

  const { from, to, date, time, seats, price } = parsed.data;
  const when = new Date(`${date} ${time}`);
  try {
    const ride = await prisma.ride.create({
      data: {
        origin: from,
        destination: to,
        departureTime: when,
        seatsTotal: seats,
        seatsAvailable: seats,
        price,
        driverId: req.user!.id,
      },
    });
    res.status(201).json(ride);
  } catch (e) {
    res.status(500).json({ message: "Failed to create ride" });
  }
});

ridesRouter.get("/all", async (_req, res) => {
  const rides = await prisma.ride.findMany({ orderBy: { createdAt: "desc" } });
  const transformed = rides.map((r) => ({
    id: r.id,
    from: r.origin,
    to: r.destination,
    date: new Date(r.departureTime).toISOString().slice(0, 10),
    time: new Date(r.departureTime).toTimeString().slice(0, 5),
    seats: r.seatsAvailable,
    price: r.price,
    driverId: r.driverId,
  }));
  res.json(transformed);
});

const createSchema = z.object({
  origin: z.string().min(1),
  destination: z.string().min(1),
  departureTime: z.string(),
  seatsTotal: z.number().int().min(1),
  price: z.number().min(0),
});

ridesRouter.post("/", requireAuth, async (req: AuthRequest, res) => {
  const parsed = createSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid input", issues: parsed.error.issues });
  const { origin, destination, departureTime, seatsTotal, price } = parsed.data;
  const ride = await prisma.ride.create({
    data: {
      origin,
      destination,
      departureTime: new Date(departureTime),
      seatsTotal,
      seatsAvailable: seatsTotal,
      price,
      driverId: req.user!.id,
    },
  });
  res.status(201).json(ride);
});

const updateSchema = z.object({
  seatsAvailable: z.number().int().min(0).optional(),
  status: z.enum(["OPEN", "FILLED", "CANCELLED"]).optional(),
});

ridesRouter.patch("/:id", requireAuth, async (req: AuthRequest, res) => {
  const parsed = updateSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid input", issues: parsed.error.issues });
  const ride = await prisma.ride.update({ where: { id: req.params.id, }, data: parsed.data });
  res.json(ride);
});

ridesRouter.delete("/:id", requireAuth, async (req: AuthRequest, res) => {
  await prisma.ride.delete({ where: { id: req.params.id } });
  res.status(204).send();
});
