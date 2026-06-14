import mongoose, { Schema } from "mongoose";

const ReadingBookSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
    },
    author: {
      type: String,
      required: true,
    },
    year: {
      type: String,
      required: true,
    },
    coverId: {
      type: Number,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

const ReadingBook =
  mongoose.models.ReadingBook ||
  mongoose.model("ReadingBook", ReadingBookSchema);

export default ReadingBook;