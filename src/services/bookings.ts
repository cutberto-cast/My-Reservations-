import { prisma } from '@/lib/prisma'
import { BookingStatus, PaymentStatus } from '@prisma/client'

export async function getBookings() {
  return prisma.booking.findMany({
    include: {
      service: true,
      client: true,
      professional: true
    }
  })
}

export async function getBookingsByUser(userId: string) {
  return prisma.booking.findMany({
    where: {
      OR: [
        { clientId: userId },
        { professionalId: userId }
      ]
    },
    include: {
      service: true,
      client: true,
      professional: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })
}

export async function createBooking(bookingData: {
  serviceId: string
  clientId: string
  professionalId: string
  date: Date
  startTime: Date
  endTime: Date
  totalAmount: number
  clientNotes?: string
}) {
  return prisma.booking.create({
    data: {
      ...bookingData,
      status: 'PENDING' as BookingStatus,
      paymentStatus: 'PENDING' as PaymentStatus
    },
    include: {
      service: true,
      client: true,
      professional: true
    }
  })
}

export async function updateBookingStatus(bookingId: string, status: BookingStatus) {
  return prisma.booking.update({
    where: { id: bookingId },
    data: { status },
    include: {
      service: true,
      client: true
    }
  })
}