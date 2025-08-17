import Resource from "../models/Resource.js";
import User from "../models/user.js";

// Bookmark a resource for the logged-in user
export const bookmarkResource = async (req, res) => {
  try {
    const userId = req.user.id;
    const resourceId = req.params.id;

    const user = await User.findById(userId);
    if (!user) return res.status(404).json({ message: "User not found" });

    if (user.bookmarks.includes(resourceId)) {
      return res.status(400).json({ message: "Already bookmarked" });
    }

    user.bookmarks.push(resourceId);
    await user.save();

    res.json({ message: "Bookmarked", resourceId });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Remove bookmark
export const unbookmarkResource = async (req, res) => {
  try {
    const userId = req.user.id;
    const resourceId = req.params.id;

    const user = await User.findById(userId);
    user.bookmarks = user.bookmarks.filter(id => id.toString() !== resourceId);
    await user.save();

    res.json({ message: "Removed bookmark" });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

// Get user's bookmarked resources (populated)
export const getUserBookmarks = async (req, res) => {
  try {
    const userId = req.user.id;
    const user = await User.findById(userId).populate({
      path: "bookmarks",
      populate: { path: "conceptId" } // optional: populate concept info
    });
    res.json(user.bookmarks || []);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
