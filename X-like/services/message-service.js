const postRepository = require("../db/message-rep");

exports.createPost = async (userId, texte) => {
  if (!userId) throw { status: 401, message: "Not authorized" };
  if (!texte?.trim()) throw { status: 400, message: "Texte is required" };

  const postDate = new Date();
  const postId = await postRepository.insertPost(
    postDate,
    userId,
    texte.trim(),
  );
  return postId;
};

exports.getPosts = async (page) => {
  const limit = 10;
  const currentPage = Math.max(Number(page) || 1, 1);
  const offset = (currentPage - 1) * limit;

  const posts = await postRepository.fetchPosts(limit, offset);
  const totalPosts = await postRepository.countPosts();

  return { page: currentPage, limit, posts, totalPosts };
};
