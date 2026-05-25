import User from "../users/users.model.js";

export const validateApiKey = async (request, response, next) => {
  const apiKey = request.headers["x-api-key"];

  try {
    if (!apiKey) {
      return response.status(401).json({
        message: "API key is required."
      });
    }

    const developer = await User.findOne({ apiKey });

    if (!developer) {
      return response.status(401).json({
        message: "Invalid API key."
      });
    }

    request.developerId = developer._id;

    return next();

  } catch (error) {
    return next(error);
  }
};