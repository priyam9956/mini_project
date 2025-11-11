import { Router } from "express";
import { prisma } from "../utils/prisma";
import { z } from "zod";
import { requireAuth, AuthRequest } from "../middleware/auth";

export const bookingsRouter = Router();

const bookSchema = z.object({ seats: z.number().int().min(1) });

bookingsRouter.post("/:rideId/book", requireAuth, async (req: AuthRequest, res) => {
  const parsed = bookSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ message: "Invalid input", issues: parsed.error.issues });
  const { rideId } = req.params;
  const ride = await prisma.ride.findUnique({ where: { id: rideId } });
  if (!ride) return res.status(404).json({ message: "Ride not found" });
  if (ride.seatsAvailable < parsed.data.seats) return res.status(400).json({ message: "Not enough seats" });

  const booking = await prisma.$transaction(async (tx) => {
    const updatedRide = await tx.ride.update({
      where: { id: rideId },
      data: { seatsAvailable: { decrement: parsed.data.seats } },
    });
    if (updatedRide.seatsAvailable < 0) throw new Error("Overbooked");

    return tx.booking.create({
      data: { rideId, userId: req.user!.id, seats: parsed.data.seats },
    });
  });

  res.status(201).json(booking);
});

bookingsRouter.delete("/:bookingId", requireAuth, async (req: AuthRequest, res) => {
  const { bookingId } = req.params;
  const booking = await prisma.booking.findUnique({ where: { id: bookingId } });
  if (!booking) return res.status(404).json({ message: "Booking not found" });
  if (booking.userId !== req.user!.id) return res.status(403).json({ message: "Forbidden" });

  await prisma.$transaction([
    prisma.booking.update({ where: { id: bookingId }, data: { status: "CANCELLED" } }),
    prisma.ride.update({ where: { id: booking.rideId }, data: { seatsAvailable: { increment: booking.seats } } }),
  ]);

  res.status(204).send();
});
