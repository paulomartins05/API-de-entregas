import { Router } from "express";
import { DelivireisLogsController } from "@/controllers/delivery-logs-controller";

import { ensureAuthenticated } from "@/middlewares/ensure-authenticated";
import { verifyUserAuthorization } from "@/middlewares/verifyUserAuthorization";

const deliviryLogsRouter = Router()
const delivireisLogsController = new DelivireisLogsController()
deliviryLogsRouter.post(
  "/", 
  ensureAuthenticated,
  verifyUserAuthorization(["sale"]),
  delivireisLogsController.create
)

deliviryLogsRouter.get(
  "/:delivery_id/show", 
  ensureAuthenticated,
  verifyUserAuthorization(["sale", "customer"]),
  delivireisLogsController.show
)


export { deliviryLogsRouter }

