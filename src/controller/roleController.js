const Role = require("../models/Role");

const createRole = async (req, res) => {
  try {
    const role = await Role.create(req.body);
    res.status(201).json({ message: "Tạo role thành công", data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getAllRoles = async (req, res) => {
  try {
    const roles = await Role.find({ deletedAt: null }).sort({ createdAt: -1 });
    res.status(200).json({ data: roles });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getRoleById = async (req, res) => {
  try {
    const role = await Role.findOne({ _id: req.params.id, deletedAt: null });
    if (!role) return res.status(404).json({ message: "Không tìm thấy role" });
    res.status(200).json({ data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const updateRole = async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, deletedAt: null },
      req.body,
      { new: true }
    );
    if (!role) return res.status(404).json({ message: "Không tìm thấy role" });
    res.status(200).json({ message: "Cập nhật thành công", data: role });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const softDeleteRole = async (req, res) => {
  try {
    const role = await Role.findOneAndUpdate(
      { _id: req.params.id, deletedAt: null },
      { deletedAt: new Date() },
      { new: true }
    );
    if (!role) return res.status(404).json({ message: "Không tìm thấy role" });
    res.status(200).json({ message: "Xoá role thành công" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createRole, getAllRoles, getRoleById, updateRole, softDeleteRole };