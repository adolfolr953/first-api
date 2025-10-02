const Mentor = require("../models/mentor.model");

const createError = require("http-errors");

async function getAll() {
  const mentors = await Mentor.find({});
  return mentors;
}

async function getById(id) {
  const mentor = await Mentor.findById(id);
  return mentor;
}

async function create(data) {
  //"find" methoth returns an array
  //"findOne" method returns an object or null
  const existingMentor = await Mentor.findOne({ email: data.email });

  if (existingMentor) {
    throw createError(409, "Mentor already exists");
  }

  const newMentor = await Mentor.create(data);
  return newMentor;
}

async function updateById(id, newData) {
  const mentorFound = await Mentor.findById(id);

  if (!mentorFound) {
    throw createError(404);
  }

  const mentor = await Mentor.findByIdAndUpdate(id, newData, { new: true });
  return mentor;
}

async function deleteById(id) {
  const mentorFound = await Mentor.findById(id);

  if (!mentorFound) {
    throw createError(404);
  }

  const deleteKoder = await koderModel.findByIdAndDelete(id);
  return deleteKoder;
}

module.exports = {
  create,
  getAll,
  getById,
  updateById,
  deleteById,
};
