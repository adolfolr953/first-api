const createError = require("http-errors");
const Generation = require("../models/generations.model");

const Mentor = require("../models/mentor.model");

async function create(data) {
  const existingGneration = await Generation.findOne({
    number: data.number,
    program: data.program,
  });

  if (existingGneration) {
    throw createError(409, "Generation already exists");
  }

  if (data.mentor) {
    const mentor = await Mentor.findById(data.mentor);
    if (!mentor) {
      throw createError(404, "Mentor not found");
    }
  }

  const generation = await Generation.create(data);

  return generation;
}

async function getAll() {
  const generations = await Generation.find();
  return generations;
}

async function getById(id) {
  const generation = await Generation.findById(id);
  return generation;
}

async function updateById(id, data) {
  const existingGeneration = await Generation.findById(id);

  if (!existingGeneration) {
    throw createError(404, "Generation not found");
  }

  if (data.program || data.number) {
    const number = data.number || existingGeneration.number;
    const program = data.program || existingGeneration.program;
  }

  const conflictingGeneration = await Generation.findOne({
    number,
    program,
  });

  if (conflictingGeneration) {
    throw createError(409, "Generation already exists");
  }

  if (data.mentor) {
    const mentor = await Mentor.findById(data.mentor);
    if (!mentor) {
      throw createError(400, "Mentor ID not found");
    }
  }

  const updatedGeneration = await Generation.findByIdAndUpdate(id, data, {
    new: true,
  });
  return updatedGeneration;
}

async function deleteById(id) {
  const existingGeneration = await Generation.findById(id);

  if (!existingGeneration) {
    throw createError(404, "Generation not found");
  }

  const generationDeleted = await Generation.findByIdAndDelete(id);
  return generationDeleted;
}

module.exports = {
  create,
  getAll,
  getById,
  updateById,
  deleteById,
};
