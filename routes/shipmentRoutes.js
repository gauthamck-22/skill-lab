import express from "express";
import {
  createShipment,
  getShipments,
  getShipment,
  updateStatus,
  updateShipment,
  deleteShipment
} from "../controllers/shipmentController.js";

const router = express.Router();

router.post("/", createShipment);
router.get("/", getShipments);
router.get("/:id", getShipment);
router.put("/:id/status", updateStatus);
router.put("/:id", updateShipment);
router.delete("/:id", deleteShipment);

export { router as default };