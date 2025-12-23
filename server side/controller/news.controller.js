import News from "../model/News.js";
import mongoose from "mongoose";
import User from "../model/User.js";
import cloudinary from "../config/clodinary.js";
import { encode } from "entities";
import slugify from "slugify";

export let createNews = async (req, res) => {
  try {
    let userId = req.userId;
    let { title, description, category } = req.body;
    let file = req.file;
    if (!file) {
      return res.status(404).json({
        message: "image is required",
      });
    }
    let checkUser = await User.findById(userId);
    if (!checkUser) {
      return res.status(404).json({
        message: "user not found",
      });
    }
    let result = await cloudinary.uploader.upload(file.path, {
      folder: "news_images",
    });
    let news = new News({
      title,
      slug: slugify(title, { lower: true }),
      description: encode(description),
      image: result.secure_url,
      category,
      author: userId,
    });
    await news.save();
    return res.status(201).json({
      message: "News created successfully",
      news,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};
export let updateNews = async (req, res) => {
  try {
    let { id } = req.params;
    let { title, description, category } = req.body;
    let file = req.file;

    let news = await News.findById(id);
    if (!news) {
      return res.status(404).json({ message: "News not found" });
    }

    if (news.author.toString() !== req.userId) {
      return res.status(403).json({ message: "You are not authorized to update this news" });
    }

    let updateData = {
      title,
      slug: slugify(title, { lower: true }),
      description: encode(description),
      category,
    };

    if (file) {
      let result = await cloudinary.uploader.upload(file.path, {
        folder: "news_images",
      });
      updateData.image = result.secure_url;
    }

    let updatedNews = await News.findByIdAndUpdate(id, updateData, {
      new: true,
    });

    return res.status(200).json({
      message: "News updated successfully",
      updatedNews,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export let deleteNews = async (req, res) => {
  try {
    let { id } = req.params;
    let news = await News.findById(id);

    if (!news) {
      return res.status(404).json({ message: "News not found" });
    }

    if (news.author.toString() !== req.userId) {
      return res.status(403).json({ message: "You are not authorized to delete this news" });
    }

    await News.findByIdAndDelete(id);

    return res.status(200).json({
      message: "News deleted successfully",
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};
export let getNews = async (req, res) => {
  try {
    let allNews = await News.find()
      .populate("category", "categoryName")
      .populate("author", "name")
      .sort({ createdAt: -1 });
    return res.status(200).json({
      message: "All News",
      allNews,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};

export let getSingleNews = async (req, res) => {
  try {
    let { slug } = req.params;
    let news;

    if (mongoose.Types.ObjectId.isValid(slug)) {
      news = await News.findById(slug)
        .populate("category", "categoryName")
        .populate("author", "name");
    } else {
      news = await News.findOne({ slug })
        .populate("category", "categoryName")
        .populate("author", "name");
    }

    if (!news) {
      return res.status(404).json({ message: "News not found" });
    }

    return res.status(200).json({
      message: "News found",
      news,
    });
  } catch (error) {
    console.log(error.message);
    res.status(500).json({
      message: "Server error",
    });
  }
};
