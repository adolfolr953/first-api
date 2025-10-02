const Koder = require("../models/koder.model");

const encryption = require("../lib/encription");

const createError = require("http-errors");

const jwt = require("../lib/jwt");

async function login(data) {
  const koder = await Koder.findOne({ email: data.email }).select("+password");

  if (!koder) {
    throw createError(401, "Invalid credentials");
  }

  const isValidPassword = encryption.compare(data.password, koder.password);

  if (!isValidPassword) {
    throw createError(401, "invalid credentials");
  }

  const token = jwt.sign({ id: koder._id });

  return token;
}

async function signUp(data) {
  const koderFound = await Koder.findOne({ email: data.email });

  if (koderFound) {
    throw createError(409, "Koder already exists");
  }

  if (!data.password) {
    throw createError(400, "Password is required");
  }

  if (data.password.length < 6) {
    {
      throw createError(400, "Password must be at least 6 characters long");
    }
  }

  const password = encryption.encrypt(data.password);

  data.password = await password;

  const newKoder = await Koder.create(data);
  return newKoder;
}

async function create(data) {
  const newKoder = await Koder.create(data);
  return newKoder;
}

async function getAll() {
  const koders = await Koder.find({});
  return koders;
}

async function getById(id) {
  const koder = await Koder.findById(id);
  return koder;
}

async function updateById(id, newData) {
  const koderFound = await Koder.findById(id);

  if (!koderFound) {
    throw createError(404);
  }

  const koder = await Koder.findByIdAndUpdate(id, newData, { new: true });
  return koder;
}

async function deleteById(id) {
  const koderFound = await Koder.findById(id);

  if (!koderFound) {
    throw createError(404);
  }

  const deleteKoder = await Koder.findByIdAndDelete(id);
  return deleteKoder;
}

module.exports = {
  create,
  getAll,
  getById,
  updateById,
  deleteById,
  signUp,
  login,
};
