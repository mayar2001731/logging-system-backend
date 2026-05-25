import Log from "./logs.model.js";
import Application from "../applications/applications.model.js";
import User from "../users/users.model.js";

export const getApplicationLogsController = async (request, response, next) => {
  const { name } = request.params;
  const {
    level,
    sort = "desc",
    page = 1,
    limit = 10
  } = request.query;

  try {
    const application = await Application.findOne({
      name,
      developer: request.userId
    });

    if (!application) {
      return response.status(404).json({ message: "Application not found." });
    }

    const filter = { application: application._id };

    if (level) {
      filter.level = level;
    }

    const logs = await Log.find(filter)
      .sort({ createdAt: sort === "asc" ? 1 : -1 })
      .skip((page - 1) * limit)
      .limit(limit);

    return response.status(200).json({ logs });
  } catch (error) {
    return next(error);
  }
};

export const createLogController = async (request, response, next) => {
  const { name } = request.params;
  const { message, level } = request.body;
  const apiKey = request.headers["x-api-key"];

  try {
    if (!apiKey) {
      return response.status(401).json({ message: "API key is required." });
    }

    const developer = await User.findOne({ apiKey });

    if (!developer) {
      return response.status(401).json({ message: "Invalid API key." });
    }

    const application = await Application.findOne({
      name,
      developer: developer._id
    });

    if (!application) {
      return response.status(404).json({ message: "Application not found." });
    }

    if (!message || !level) {
      return response.status(400).json({ message: "Message and level are required." });
    }

    const existingLog = await Log.findOne({
      message,
      level,
      application: application._id
    });

    if (existingLog) {
      existingLog.count += 1;
      await existingLog.save();

      return response.status(200).json({
        message: "Log count updated successfully.",
        log: existingLog
      });
    }

    const log = await Log.create({
      message,
      level,
      application: application._id
    });

    return response.status(201).json({
      message: "Log created successfully.",
      log
    });
  } catch (error) {
    return next(error);
  }
};