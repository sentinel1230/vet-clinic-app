const { DataTypes } = require("sequelize");
const sequelize = require("../../db");

const Vet = sequelize.define(
  "Vets",
  {
    vetId: {
      type: DataTypes.UUID,
      primaryKey: true,
      allowNull: false,
      references: {
        model: "Users",
        key: "id",
      },
      onDelete: "CASCADE",
    },
    commonInfo: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  {
    timestamps: false,
    tableName: "Vets",
  },
);

module.exports = Vet;
