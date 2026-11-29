import { Router } from "express";

import { UsersController } from "@/controllers/users-controller";

const UsersRoutes = Router()
const usersController = new UsersController()

UsersRoutes.post("/", usersController.create)

export { UsersRoutes}