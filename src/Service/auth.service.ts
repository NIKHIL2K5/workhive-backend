import bcrypt from 'bcryptjs'
import jwt from 'jsonwebtoken'
import User from "../Models/User.model.js"


interface RegisterPayload {
    name: string,
    userName: string,
    email: string,
    password: string,
    country: string,
    role?: "Freelancer" | "Client",
    avatar?: string;
}

interface LoginPayload {
  email: string
  password: string
  role: "Freelancer" | "Client"
}

interface CustomError extends Error {
    statusCode?: number;
}

export const registerservice = async (payload: RegisterPayload) => {
    const { name, userName, email, password, country, role } = payload

    if (!name) {
        const error: CustomError = new Error("Name is required")
        error.statusCode = 400
        throw error
    }
    if (!userName) {
        const error: CustomError = new Error("User name required")
        error.statusCode = 400
        throw error
    }
    if (!email) {
        const error: CustomError = new Error("Email is required")
        error.statusCode = 400
        throw error
    }
    if (!password) {
        const error: CustomError = new Error("Password required")
        error.statusCode = 400
        throw error
    }
    if (!country) {
        const error: CustomError = new Error("Country required")
        error.statusCode = 400
        throw error
    }
    if (!role) {
        const error: CustomError = new Error("Role required")
        error.statusCode = 400
        throw error
    }

    if (!(role === "Client") && !(role === "Freelancer")) {
        const error: CustomError = new Error("Role can be either Client or Freelancer")
        error.statusCode = 400
        throw error
    }

    const existingUser = await User.findOne({ email })
    if (existingUser) {
        const error: CustomError = new Error("Email already in use")
        error.statusCode = 400
        throw error
    }
    const existingUsername = await User.findOne({ userName })
    if (existingUsername) {
        const error: CustomError = new Error("Username already in use")
        error.statusCode = 400
        throw error
    }

    const hashedPassword = await bcrypt.hash(password, 10)
    const user = await User.create({
        name,
        username:userName,
        email,
        password: hashedPassword,
        country,
        role,
        provider: "local",
        avatar: payload.avatar || "",
    })
    const token = jwt.sign(
        {
            id: user._id.toString(),
            role: user.role
        },
        process.env.JWT_SECRET as string,
        { expiresIn: "7d" }
    )
    return {
        success: true,
        statusCode: 201,
        message: "User registered successfully",
        data: {
            id: user._id,
            name: user.name,
            username: user.username,
            email: user.email,
            country: user.country,
            role: user.role,
            token
        }
    }
}

export const loginservice = async (payload: LoginPayload) => {
  const { email, password, role } = payload

  if (!email) {
    const error: CustomError = new Error("Email is required")
    error.statusCode = 400
    throw error
  }

  if (!password) {
    const error: CustomError = new Error("Password is required")
    error.statusCode = 400
    throw error
  }

  if (!role) {
    const error: CustomError = new Error("Role is required")
    error.statusCode = 400
    throw error
  }

  if (!["Freelancer", "Client"].includes(role)) {
    const error: CustomError = new Error(
      "Role must be either Freelancer or Client"
    )
    error.statusCode = 400
    throw error
  }

  const user = await User.findOne({ email })

  if (!user) {
    const error: CustomError = new Error("Invalid email or password")
    error.statusCode = 401
    throw error
  }

  if (user.provider !== "local") {
    const error: CustomError = new Error(
      `Please login using ${user.provider}`
    )
    error.statusCode = 400
    throw error
  }

  const isPasswordValid = await bcrypt.compare(password, user.password)

  if (!isPasswordValid) {
    const error: CustomError = new Error("Invalid email or password")
    error.statusCode = 401
    throw error
  }

  // 🔥 Role Check Here
  if (user.role !== role) {
    const error: CustomError = new Error(
      `You are not registered as a ${role}`
    )
    error.statusCode = 403
    throw error
  }

  const token = jwt.sign(
    {
      id: user._id.toString(),
      role: user.role
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "7d" }
  )

  return {
    success: true,
    statusCode: 200,
    message: "Login successful",
    data: {
      id: user._id,
      name: user.name,
      username: user.username,
      email: user.email,
      country: user.country,
      role: user.role,
      token
    }
  }
}