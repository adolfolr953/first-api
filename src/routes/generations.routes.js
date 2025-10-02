const express = require("express");

const createError = require("http-errors");

const generationsUseCases = require("../usecase/generations.usecase");

const router = express.Router();

router.get("/", async (request, response) => {
  try {
    const generations = await generationsUseCases.getAll();

    response.json({
      success: true,
      message: "All generations",
      data: { generations },
    });
  } catch (error) {
    response.status(error.status || 500);
    response.json({
      success: false,
      message: error.message,
    });
  }
});

router.get("/:id", async (request, response) => {
  try {
    const id = request.params.id;
    const generation = await generationsUseCases.getById(id);

    response.json({
      success: true,
      message: "Generation found",
      data: { generation },
    });
  } catch (error) {
    response.status(error.status || 500);
    response.json({
      success: false,
      message: error.message,
    });
  }
});

router.post("/", async (request, response) => {
  try {
    const data = request.body;
    const newGeneration = await generationsUseCases.create(data);

    response.status(201);
    response.json({
      success: true,
      message: "Generation created",
      data: { generation: newGeneration },
    });
  } catch (error) {
    response.status(error.status || 500);
    response.json({
      success: false,
      message: error.message,
    });
  }
});

router.patch("/:id", async (request, response) => {
  try {
    const id = request.params.id;
    const data = request.body;

    const generation = await generationUseCasesupdateById(id, data);
    response.json({
      success: true,
      message: "Generation updated",
      data: { generation },
    });
  } catch (error) {
    response.status(error.status || 500);
    response.json({
      success: false,
      message: error.message,
    });
  }
});

router.delete("/:id", async (request, response) => {
  try {
    const id = request.params.id;
    const generation = await generationUseCases.deleteById(id);
    response.json({
      success: true,
      message: "Generation deleted",
      data: { generation },
    });
  } catch (error) {
    response.status(error.status || 500);
    response.json({
      success: false,
      message: error.message,
    });
  }
});

module.exports = router;
