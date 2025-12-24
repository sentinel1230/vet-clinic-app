const sequelize = require("../../db");
const { DataTypes } = require("sequelize");

const User = sequelize.define(
  "User",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    role: {
      allowNull: false,
      defaultValue: process.env.ROLE_USER,
      type: DataTypes.ENUM(
        process.env.ROLE_USER,
        process.env.ROLE_VET,
        process.env.ROLE_ADMIN,
      ),
    },
    isActivated: {
      type: DataTypes.BOOLEAN,
      defaultValue: false,
    },
    activationLink: {
      type: DataTypes.STRING,
      allowNull: true,
    },
    profileImage: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  { timestamps: false },
);

module.exports = User;
