import { prisma } from "@/database/prisma";
import { AppError } from "@/utils/AppError";
import { Request, Response } from "express";
import { z } from "zod"

export class DelivireisLogsController{
  async create(request: Request, response: Response) {
    const bodySchema = z.object({
      delivery_id: z.string().uuid(),
      description: z.string()
    })

    const { delivery_id, description } = bodySchema.parse(request.body)

    const delivery = await prisma.delivery.findUnique({
      where: { id: delivery_id }
    })

    if(!delivery) {
      throw new AppError("deliviry not found", 401)
    }

    if(delivery.status === "processing") {
      throw new AppError("change status to shipped")
    }

    if(delivery.status === "delivered") {
      throw new AppError("This order has already been delivered")
    }

    await prisma.deliveryLog.create({
      data: {
        deviveryId: delivery_id,
        description
      }
    })

    return response.status(201).json({ message: "ok" })
  }

  async show(request: Request, response: Response) {
    const paramsSchema = z.object({
      delivery_id: z.string().uuid()
    })

    const { delivery_id } = paramsSchema.parse(request.params)

    const delivery = await prisma.delivery.findUnique({
      where: { id: delivery_id },
      include: {
        logs: true
      }
    })

    if(request.user?.role === "customer" && request.user.id !== delivery?.userId) {
      throw new AppError("the user can only view their deliveries", 401)
    }

    return response.json(delivery)

  }

}

