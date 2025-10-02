const express = require("express");

const createError = require("http-errors");

const mentorsUseCases = require("../usecase/mentors.usecase");

const router = express.Router();

router.get("/", async (request, response) => {
  try {
    const mentor = await mentorsUseCases.getAll();
    response.json({
      success: true,
      message: "All mentors",
      data: {
        mentors: mentor,
      },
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
    const mentor = await mentorsUseCases.getById(id);

    if (!mentor) {
      throw createError(404, "Mentor not found");
    }

    response.json({
      success: true,
      message: "Mentor by id",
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
    const mentorData = request.body;
    const mentor = await mentorsUseCases.create(mentorData);
    response.json({
      success: true,
      message: "Mentor created",
      data: {
        mentor: mentor,
      },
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
    const mentorData = request.body;
    const mentorUpdated = await mentorsUseCases.updateById(id, mentorData);

    response.json({
      success: true,
      message: "Mentor created",
      data: {
        mentor: mentorUpdated,
      },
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
    const mentorDeleted = await mentorsUseCases.deleteById(id);

    response.json({
      success: true,
      message: "Mentor deleted",
      data: {
        mentor: mentorDeleted,
      },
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
