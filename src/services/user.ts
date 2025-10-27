import { prisma } from '@/lib/prisma'
import bcrypt from 'bcryptjs'
import { UserRole } from '@prisma/client'

export interface CreateUserData {
  email: string
  name?: string
  password: string
  role?: UserRole
  phone?: string
}

export async function createUser(userData: CreateUserData) {
  const hashedPassword = await bcrypt.hash(userData.password, 12)
  
  return prisma.user.create({
    data: {
      ...userData,
      password: hashedPassword,
      role: userData.role || 'CLIENT',
    },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      phone: true,
      createdAt: true,
      updatedAt: true,
    }
  })
}

export async function getUserById(id: string) {
  return prisma.user.findUnique({
    where: { id },
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      phone: true,
      image: true,
      profile: true,
      services: {
        include: {
          bookings: true,
          reviews: true,
        }
      },
      clientBookings: {
        include: {
          service: true,
          professional: true,
        }
      },
      professionalBookings: {
        include: {
          service: true,
          client: true,
        }
      },
      createdAt: true,
      updatedAt: true,
    }
  })
}

export async function getUserByEmail(email: string) {
  return prisma.user.findUnique({
    where: { email: email.toLowerCase().trim() },
    select: {
      id: true,
      email: true,
      name: true,
      password: true,
      role: true,
    }
  })
}

export async function updateUser(id: string, data: Partial<CreateUserData>) {
  if (data.password) {
    data.password = await bcrypt.hash(data.password, 12)
  }

  return prisma.user.update({
    where: { id },
    data,
    select: {
      id: true,
      email: true,
      name: true,
      role: true,
      phone: true,
      updatedAt: true,
    }
  })
}

export async function deleteUser(id: string) {
  return prisma.user.delete({
    where: { id }
  })
}