const sequelize = require("../../db");
const { DataTypes } = require("sequelize");

const ServicesTypes = sequelize.define(
  "ServicesTypes",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    servicesTypeName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    servicesTypeDescription: {
      type: DataTypes.TEXT,
      allowNull: true,
    },
    servicesTypeImage: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  { timestamps: false },
);

module.exports = ServicesTypes;
