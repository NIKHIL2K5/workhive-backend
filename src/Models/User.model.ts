import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true,
        trim: true
    },
    username: {
        type: String,
        unique: true,
        sparse: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },
    password: {
        type: String,
        required: function () {
            return this.provider === "local"
        }
    },
    role: {
        type: String,
        enum: ["Freelancer", "Client"],
        default: "Client"
    },
    country: {
        type: String,
    },
    avatar: {
        type: String,
        trim: true,
        default: ""
    },

    provider: {
        type: String,
        enum: ["local", "google"],
    },
    googleId: {
        type: String,
        unique: true,
        sparse: true
    }
}, { timestamps: true })

const user = mongoose.model("User", userSchema)

export default user