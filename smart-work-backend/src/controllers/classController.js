import Class from "../models/class.js";
import Resource from "../models/Resource.js";

export const getClassById = async (req, res) => {
  try {
    const cls = await Class.findById(req.params.id).populate({
      path: "subjects.chapters.concepts.resources"
    });
    if (!cls) return res.status(404).json({ message: "Class not found" });
    res.json(cls);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

export const addResource = async (req, res) => {
  try {
    const { conceptId, title, description, type, url, contributor } = req.body;
    const resource = await Resource.create({ conceptId, title, description, type, url, contributor });

    await Class.updateOne(
      { "subjects.chapters.concepts._id": conceptId },
      { $push: { "subjects.$[].chapters.$[].concepts.$[c].resources": resource._id } },
      { arrayFilters: [{ "c._id": conceptId }] }
    );

    res.status(201).json(resource);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};
