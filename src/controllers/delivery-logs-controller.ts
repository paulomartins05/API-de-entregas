import { Request, Response } from "express";


export class DelivireisLogsController{
  async create(request: Request, response: Response) {
    return response.json({ message: "ok" })
  }
}

