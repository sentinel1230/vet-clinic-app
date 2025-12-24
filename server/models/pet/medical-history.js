const { DataTypes } = require("sequelize");
const sequelize = require("../../db");

const MedicalHistory = sequelize.define(
  "MedicalHistory",
  {
    id: {
      type: DataTypes.UUID,
      defaultValue: DataTypes.UUIDV4,
      primaryKey: true,
    },
    petId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "Pets",
        key: "id",
      },
    },
    visitDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    description: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  { timestamps: false },
);

module.exports = MedicalHistory;
