import Application from "./applications.model.js";
import Log from "../logs/logs.model.js";

export const getAllApplicationsController = async (request, response, next) => {
  try {
    const applications = await Application.find({ developer: request.userId });

    return response.status(200).json({ applications });
  } catch (error) {
    return next(error);
  }
};

export const getApplicationByNameController = async (request, response, next) => {
  const { name } = request.params;

  try {
    const application = await Application.findOne({
      name,
      developer: request.userId
    });

    if (!application) {
      return response.status(404).json({ message: "Application not found." });
    }

    return response.status(200).json({ application });
  } catch (error) {
    return next(error);
  }
};

export const createApplicationController = async (request, response, next) => {
  const { name } = request.body;

  try {
    if (!name) {
      return response.status(400).json({ message: "Application name is required." });
    }

    const application = await Application.create({
      name,
      developer: request.userId
    });

    return response.status(201).json({
      message: "Application created successfully.",
      application
    });
  } catch (error) {
    return next(error);
  }
};

export const deleteApplicationController = async (request, response, next) => {
  const { name } = request.params;

  try {
    const application = await Application.findOneAndDelete({
      name,
      developer: request.userId
    });

    if (!application) {
      return response.status(404).json({ message: "Application not found." });
    }

    await Log.deleteMany({ application: application._id });

    return response.status(200).json({
      message: "Application deleted successfully."
    });
  } catch (error) {
    return next(error);
  }
};