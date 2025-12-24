const sequelize = require("../../db");
const { DataTypes } = require("sequelize");

const Services = sequelize.define(
  "Services",
  {
    id: {
      type: DataTypes.UUID,
      primaryKey: true,
    },
    servicesTypeId: {
      type: DataTypes.UUID,
      allowNull: false,
      references: {
        model: "ServicesTypes",
        key: "id",
      },
    },
    serviceName: {
      type: DataTypes.STRING(255),
      allowNull: false,
    },
    serviceCost: {
      type: DataTypes.DECIMAL(10, 2),
      allowNull: false,
    },
    serviceDuration: {
      type: DataTypes.TIME,
      allowNull: false,
    },
  },
  { timestamps: false },
);

module.exports = Services;
