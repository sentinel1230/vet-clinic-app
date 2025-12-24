const User = require("./user/user-model");
const Token = require("./user/token-model");
const Pet = require("./pet/pet-model");
const Appointment = require("./appointment/appointment-model");
const MedicalHistory = require("./pet/medical-history");
const ServicesType = require("./service/servicesTypes-model");
const Services = require("./service/services-model");
const VetServicesTypes = require("./vet/vet-servicesTypes-model");
const Schedule = require("./vet/schedule-model");
const Clinic = require("./clinic/clinic");
const UserClinic = require("./clinic/user-clinic");

Pet.belongsTo(User, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
User.hasMany(Pet, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

MedicalHistory.belongsTo(Pet, {
  foreignKey: "petId",
  onDelete: "CASCADE",
});
Pet.hasMany(MedicalHistory, {
  foreignKey: "petId",
  onDelete: "CASCADE",
});

Appointment.belongsTo(Pet, {
  foreignKey: "petId",
  as: "pet",
  onDelete: "CASCADE",
});
Pet.hasMany(Appointment, {
  foreignKey: "petId",
  onDelete: "CASCADE",
});

Appointment.belongsTo(Services, {
  foreignKey: "serviceId",
  as: "service",
  onDelete: "CASCADE",
});
Services.hasMany(Appointment, {
  foreignKey: "serviceId",
  onDelete: "CASCADE",
});

Appointment.belongsTo(User, {
  foreignKey: "userId",
  as: "client",
  onDelete: "CASCADE",
});
User.hasMany(Appointment, {
  foreignKey: "userId",
  as: "clientAppointments",
  onDelete: "CASCADE",
});

Appointment.belongsTo(User, {
  foreignKey: "vetId",
  as: "vet",
  onDelete: "CASCADE",
});
User.hasMany(Appointment, {
  foreignKey: "vetId",
  as: "vetAppointments",
  onDelete: "CASCADE",
});

VetServicesTypes.belongsTo(User, {
  foreignKey: "vetId",
  as: "vet",
  onDelete: "CASCADE",
});
VetServicesTypes.belongsTo(ServicesType, {
  foreignKey: "servicesTypeId",
  as: "servicesType",
  onDelete: "CASCADE",
});
ServicesType.hasMany(VetServicesTypes, {
  foreignKey: "servicesTypeId",
  as: "vetServicesTypes",
  onDelete: "CASCADE",
});
User.hasMany(VetServicesTypes, {
  foreignKey: "vetId",
  as: "vetServicesTypes",
  onDelete: "CASCADE",
});

Schedule.belongsTo(User, {
  foreignKey: "vetId",
  as: "vetSchedules",
  onDelete: "CASCADE",
});
User.hasMany(Schedule, {
  foreignKey: "vetId",
  as: "vetSchedules",
  onDelete: "CASCADE",
});

Token.belongsTo(User, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});
User.hasOne(Token, {
  foreignKey: "userId",
  onDelete: "CASCADE",
});

ServicesType.hasMany(Services, {
  foreignKey: "servicesTypeId",
  onDelete: "CASCADE",
});
Services.belongsTo(ServicesType, {
  foreignKey: "servicesTypeId",
});

User.belongsToMany(Clinic, {
  through: UserClinic,
  foreignKey: "userId",
  as: "clinics",
});
Clinic.belongsToMany(User, {
  through: UserClinic,
  foreignKey: "clinicId",
  as: "staff",
});

module.exports = {
  User,
  Pet,
  Token,
  MedicalHistory,
  ServicesType,
  Services,
  Schedule,
  VetServicesTypes,
  Appointment,
  Clinic,
  UserClinic,
};
