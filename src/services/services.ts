import { prisma } from '@/lib/prisma'
import { ServiceCategory } from '@prisma/client'

export async function getServices() {
  return prisma.service.findMany({
    include: {
      professional: {
        include: {
          profile: true
        }
      }
    },
    where: {
      isActive: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })
}

export async function getService(id: string) {
  return prisma.service.findUnique({
    where: { id },
    include: {
      professional: {
        include: {
          profile: true
        }
      },
      reviews: {
        include: {
          client: true
        }
      }
    }
  })
}

export async function getServicesByProfessional(professionalId: string) {
  return prisma.service.findMany({
    where: { professionalId },
    include: {
      professional: true,
      bookings: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })
}

export async function createService(serviceData: {
  title: string
  description: string
  price: number
  duration: number
  category: ServiceCategory
  professionalId: string
  image?: string
}) {
   return prisma.service.create({
    data: serviceData,
     include: {
      professional: true
    }
  })
}

import { Prisma } from '@prisma/client'

export async function updateService(
  id: string, 
  data: Prisma.ServiceUpdateInput
) {
  return prisma.service.update({
    where: { id },
    data,
    include: {
      professional: true
    }
  })
}

export async function deleteService(id: string) {
  return prisma.service.update({
    where: { id },
    data: { isActive: false }
  })
}