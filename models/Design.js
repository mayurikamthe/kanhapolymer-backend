import mongoose from "mongoose";

const DesignSchema = new mongoose.Schema(
  {
    material: String,
    handle: String,
    color: String,
    size: String,
    logoUrl: String,
  },
  { timestamps: true }
);

export default mongoose.model("Design", DesignSchema);
