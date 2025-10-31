// models/Delivery.js
import mongoose from "mongoose";

const DELIVERY_STATUS = [
  "Pending",          // created, waiting for pickup
  "Accepted",         // accepted by driver/vendor
  "PickedUp",         // food picked up
  "EnRoute",          // on the way
  "Delivered",        // delivered to user
  "Cancelled"         // cancelled by vendor/admin
];

const deliverySchema = new mongoose.Schema(
  {
    orderId: { type: mongoose.Schema.Types.ObjectId, ref: "Order", required: true },
    vendorId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    userId:   { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },

    pickupAddress: { type: String, required: true },   // vendor location / kitchen
    dropAddress:   { type: String, required: true },   // user delivery address

    fee: { type: Number, default: 0 },                 // optional delivery fee
    notes: { type: String },

    // optional driver assignment (you can add a Driver collection later)
    driver: {
      name: String,
      phone: String,
      id: { type: mongoose.Schema.Types.ObjectId, ref: "User" } // if you use a Driver role
    },

    status: { type: String, enum: DELIVERY_STATUS, default: "Pending" },
    timeline: [
      {
        at: { type: Date, default: Date.now },
        status: { type: String },
        by: { type: String } // 'vendor' | 'driver' | 'admin' | 'system'
      }
    ]
  },
  { timestamps: true }
);

export default mongoose.model("Delivery", deliverySchema);
export { DELIVERY_STATUS };
