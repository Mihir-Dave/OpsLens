
import {
  addComment,
  getComments,
} from "../services/commentService.js";

// Add a comment
const createComment = async (req, res, next) => {
  try {
    const comment = await addComment(
      Number(req.params.ticketId),
      req.user,
      req.body.content
    );

    res.status(201).json({
      success: true,
      message: "Comment added successfully",
      data: comment,
    });
  } catch (error) {
    next(error);
  }
};

// Get all comments for a ticket
const fetchComments = async (req, res, next) => {
  try {
    const comments = await getComments(
      Number(req.params.ticketId),
      req.user
    );

    res.status(200).json({
      success: true,
      message: "Comments fetched successfully",
      data: comments,
    });
  } catch (error) {
    next(error);
  }
};

export { createComment, fetchComments };
