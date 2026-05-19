import mongoose from "mongoose";

const postSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: true,
    },

    author: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
    },

    category: {
      type: String,
      required: true,
    },

    tags: [
      {
        type: String,
      },
    ],

    status: {
      type: String,
      enum: ["Published", "Draft"],
      default: "Draft",
    },

    created: {
      date: {
        type: Number,
        default: () => new Date().getDate(),
      },

      month: {
        type: String,
        default: () =>
          new Date().toLocaleString("default", { month: "long" }),
      },

      year: {
        type: Number,
        default: () => new Date().getFullYear(),
      },
    },

    thumbnail: {
      type: String,
    },

    shortDescription: {
      type: String,
      required: true,
    },

    content: {
      type: String,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

const Post = mongoose.model("Post", postSchema);

export default Post;