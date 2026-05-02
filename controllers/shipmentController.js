import Shipment from "../models/Shipment.js";
import generateTrackingId from "../utils/trackingId.js";

// Valid transitions
const flow = {
  "created": "picked-up",
  "picked-up": "in-transit",
  "in-transit": "out-for-delivery",
  "out-for-delivery": "delivered"
};

// CREATE
export const createShipment = async (req, res) => {
  try {
    const { sender, receiver } = req.body;

    if (!sender || !receiver) {
      return res.status(400).json({ msg: "Sender & Receiver required" });
    }

    const shipment = await Shipment.create({
      trackingId: generateTrackingId(),
      sender,
      receiver,
      history: [{ status: "created" }]
    });

    res.status(201).json(shipment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
export const getShipments = async (req, res) => {
  try {
    const shipments = await Shipment.find();
    res.json(shipments);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE (TRACK)
export const getShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findOne({
      trackingId: req.params.id
    });

    if (!shipment) {
      return res.status(404).json({ msg: "Shipment not found" });
    }

    res.json(shipment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE STATUS
export const updateStatus = async (req, res) => {
  try {
    const shipment = await Shipment.findOne({
      trackingId: req.params.id
    });

    if (!shipment) {
      return res.status(404).json({ msg: "Shipment not found" });
    }

    const next = req.body.status;

    if (flow[shipment.currentStatus] !== next) {
      return res.status(400).json({ msg: "Invalid status transition" });
    }

    shipment.currentStatus = next;

    shipment.history.push({
      status: next,
      location: req.body.location || "Unknown"
    });

    await shipment.save();

    res.json(shipment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE DETAILS
export const updateShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findOneAndUpdate(
      { trackingId: req.params.id },
      req.body,
      { new: true }
    );

    if (!shipment) {
      return res.status(404).json({ msg: "Not found" });
    }

    res.json(shipment);

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// DELETE
export const deleteShipment = async (req, res) => {
  try {
    const shipment = await Shipment.findOneAndDelete({
      trackingId: req.params.id
    });

    if (!shipment) {
      return res.status(404).json({ msg: "Not found" });
    }

    res.json({ msg: "Shipment deleted" });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};