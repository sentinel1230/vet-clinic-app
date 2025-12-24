const { DataTypes } = require("sequelize");
const sequelize = require("../../db");

const Appointment = sequelize.define("Appointment", {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true,
  },
  clientId: {
    // клиент
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "Users",
      key: "id",
    },
  },
  petId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "Pets",
      key: "id",
    },
  },
  serviceTypeId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "ServicesTypes",
      key: "id",
    },
  },
  serviceId: {
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "Services",
      key: "id",
    },
  },
  vetId: {
    // ветеринар к которому записывается клиент (у меня ветерианры и администраторы хранятся в одной таблице Users
    // , а роли определяются с помощью поля role)
    type: DataTypes.UUID,
    allowNull: false,
    references: {
      model: "Users",
      key: "id",
    },
  },
  appointmentDate: {
    type: DataTypes.DATE,
    allowNull: false,
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: true,
  },
});

module.exports = Appointment;
