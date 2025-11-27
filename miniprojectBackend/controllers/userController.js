import User from "../models/User.js";
import generateToken from "../utils/generateToken.js";

// 🧠 Register a new user
export const registerUser = async (req, res) => {
  try {
    const { name, email, password, salary, incomeSource, interests, investmentTypes } = req.body;

    const existingUser = await User.findOne({ email });
    if (existingUser) return res.status(400).json({ message: "User already exists" });

    const user = await User.create({
      name,
      email,
      password,
      salary: salary || 0,
      incomeSource: incomeSource || "",
      interests: interests || "",
      investmentTypes: investmentTypes || ""
    });
    const token = generateToken(user._id);

    res.status(201).json({
      _id: user._id,
      name: user.name,
      email: user.email,
      salary: user.salary,
      incomeSource: user.incomeSource,
      interests: user.interests,
      investmentTypes: user.investmentTypes,
      token,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🔐 Login user
export const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    const user = await User.findOne({ email });
    if (user && (await user.matchPassword(password))) {
      const token = generateToken(user._id);
      res.json({
        _id: user._id,
        name: user.name,
        email: user.email,
        token,
      });
    } else {
      res.status(401).json({ message: "Invalid email or password" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🧍 Get user profile (protected)
export const getUserProfile = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("-password");
    if (!user) return res.status(404).json({ message: "User not found" });
    res.json(user);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 🗑️ Delete User & Data
export const deleteUser = async (req, res) => {
  try {
    await User.findByIdAndDelete(req.user.id);
    // Optionally delete assets too if not handled by cascade (MongoDB doesn't cascade by default)
    // await Asset.deleteMany({ userId: req.user.id }); 
    // Ideally we should import Asset model here to delete assets, but for now user deletion is key.
    res.json({ message: "User deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
