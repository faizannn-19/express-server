const { User, Post } = require("../models/associations");

exports.createPost = async (req, res, next) => {
  try {
    const { title, content, userId } = req.body;

    const user = await User.findByPk(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    const post = await Post.create({
      title,
      content,
      userId,
    });

    res.status(201).json(post);
  } catch (error) {
    next(error);
  }
};

exports.getUsersWithPosts = async (req, res, next) => {
  try {
    const users = await User.findAll({
      include: Post,
    });

    res.json(users);
  } catch (error) {
    next(error);
  }
};
