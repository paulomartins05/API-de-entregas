import { Router } from "express";
import { DeliveriesController } from "@/controllers/deliveries-controller";
import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization";
import { DelivireisStatusController } from "@/controllers/deliveries-status-controller";

const deliveriesRouter = Router()
const deliveriesController = new DeliveriesController()
const delivireisStatusController = new DelivireisStatusController()

deliveriesRouter.use(ensureAuthenticated, verifyUserAuthorization(["sale"]))
deliveriesRouter.post("/", deliveriesController.create)
deliveriesRouter.get("/", deliveriesController.index)

deliveriesRouter.patch("/:id/status", delivireisStatusController.update)

export { deliveriesRouter}