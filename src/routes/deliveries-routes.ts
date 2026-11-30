import { Router } from "express";
import { DeliveriesController } from "@/controllers/deliveries-controller";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization";

const deliveriesRouter = Router()
const deliveriesController = new DeliveriesController()

deliveriesRouter.use(ensureAuthenticated, verifyUserAuthorization(["sale"]))
deliveriesRouter.post("/", deliveriesController.create)
deliveriesRouter.get("/", deliveriesController.index)

export { deliveriesRouter}