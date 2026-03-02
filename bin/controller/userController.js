const User = require("../models/User");
const bcrypt = require("bcrypt");

const createUser = async (req, res) => {
  try {
    const { password, ...rest } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({ ...rest, password: hashedPassword });
    const { password: _, ...data } = user.toObject();
    res.status(201).json({ message: "Tạo user thành công", data });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllUsers = async (req, res) => {
  try {
    const users = await User.find({ deletedAt: null })
      .select("-password")
      .populate("role", "name description")
      .sort({ createdAt: -1 });
    res.status(200).json({ data: users });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getUserById = async (req, res) => {
  try {
    const user = await User.findOne({ _id: req.params.id, deletedAt: null })
      .select("-password")
      .populate("role", "name description");
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
    res.status(200).json({ data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateUser = async (req, res) => {
  try {
    const { password, ...rest } = req.body;
    if (password) rest.password = await bcrypt.hash(password, 10);
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, deletedAt: null },
      rest,
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
    res.status(200).json({ message: "Cập nhật thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const softDeleteUser = async (req, res) => {
  try {
    const user = await User.findOneAndUpdate(
      { _id: req.params.id, deletedAt: null },
      { deletedAt: new Date() },
      { new: true }
    );
    if (!user) return res.status(404).json({ message: "Không tìm thấy user" });
    res.status(200).json({ message: "Xoá user thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const enableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
      { email, username, deletedAt: null },
      { status: true },
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "Thông tin không chính xác" });
    res.status(200).json({ message: "Kích hoạt user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const disableUser = async (req, res) => {
  try {
    const { email, username } = req.body;
    const user = await User.findOneAndUpdate(
      { email, username, deletedAt: null },
      { status: false },
      { new: true }
    ).select("-password");
    if (!user) return res.status(404).json({ message: "Thông tin không chính xác" });
    res.status(200).json({ message: "Vô hiệu hoá user thành công", data: user });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createUser, getAllUsers, getUserById, updateUser, softDeleteUser, enableUser, disableUser };