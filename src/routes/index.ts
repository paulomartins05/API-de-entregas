import { Router } from "express";
import { UsersRoutes } from "./users-routes";
import { sessionsRouter } from "./sessions-routes";

const routes = Router()

routes.use("/users", UsersRoutes)
routes.use("/sessions", sessionsRouter)

export { routes }