import { loginservice, registerservice } from "../Service/auth.service.js";
import cloudinary from "../config/cloudinary.js";
import { Request, Response, NextFunction } from "express";

export const registercontroller = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    console.log("BODY:", req.body);
    console.log("FILE:", req.file);
    let avatarUrl = "";

    // 👇 If user uploaded a file
    if (req.file) {
      const base64Image = `data:${req.file.mimetype};base64,${req.file.buffer.toString("base64")}`;

      const uploadResponse = await cloudinary.uploader.upload(
        base64Image,
        {
          folder: "hive_profiles",
        }
      );

      avatarUrl = uploadResponse.secure_url;
    }

    // 👇 Merge body + avatar URL
    const payload = {
      ...req.body,
      avatar: avatarUrl,
    };

    const response = await registerservice(payload);

    return res.status(response.statusCode).json({
      success: response.success,
      statusCode: response.statusCode,
      message: response.message,
      data: response.data,
    });

  } catch (error) {
    next(error);
  }
};

export const logincontroller = async (
  req: Request,
  res: Response,
  next: NextFunction
) => {
  try {
    const response = await loginservice(req.body);

    return res.status(response.statusCode).json(response);

  } catch (error) {
    next(error);
  }
};