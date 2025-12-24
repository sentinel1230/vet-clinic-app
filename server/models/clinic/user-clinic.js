const { DataTypes } = require("sequelize");
const sequelize = require("../../db");

const UserClinic = sequelize.define(
  "UserClinic",
  {
    userId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      references: { model: "Users", key: "id" },
      onDelete: "CASCADE",
    },
    clinicId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      references: { model: "Clinics", key: "id" },
      onDelete: "CASCADE",
    },
  },
  { timestamps: false },
);

module.exports = UserClinic;
