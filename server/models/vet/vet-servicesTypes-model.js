const sequelize = require("../../db");
const { DataTypes, INTEGER } = require("sequelize");

const VetServicesTypes = sequelize.define(
  "VetServicesTypes",
  {
    vetId: {
      type: DataTypes.UUID,
      primaryKey: true,
      references: {
        model: "Users",
        key: "id",
      },
    },
    servicesTypeId: {
      type: DataTypes.UUID,
      primaryKey: true,
      references: {
        model: "ServicesTypes",
        key: "id",
      },
    },
    workExperience: {
      type: INTEGER,
      allowNull: true,
    },
    resume: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
  },
  { timestamps: false },
);

module.exports = VetServicesTypes;
