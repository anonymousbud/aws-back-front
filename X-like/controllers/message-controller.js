const postService = require("../services/message-service");

exports.post = async (req, res) => {
  try {
    const userId = req.auth?.userId;
    const texte = req.body?.texte;

    const postId = await postService.createPost(userId, texte);

    return res.status(201).json({ message: "Post created", postId });
  } catch (error) {
    const status = error.status || 500;
    const message = error.message || "Server error";
    return res.status(status).json({ erreur: message });
  }
};

exports.messages = async (req, res) => {
  try {
    const result = await postService.getPosts(req.query.page);
    return res.json(result);
  } catch (error) {
    console.error("fetch posts error:", error);
    return res.status(500).json({ erreur: "Server error" });
  }
};
