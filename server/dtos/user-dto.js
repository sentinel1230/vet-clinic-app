module.exports = class UserDto {
  email;
  id;
  isActivated;
  role;
  profileImage;
  clinicId;
  clinicName;

  constructor(model) {
    this.email = model.email;
    this.id = model.id;
    this.isActivated = model.isActivated;
    this.role = model.role;
    this.profileImage = model.profileImage;

    if (model.clinics && model.clinics.length > 0) {
      this.clinicId = model.clinics[0].id;
      this.clinicName = model.clinics[0].name;
    } else {
      this.clinicId = null;
      this.clinicName = null;
    }
  }
};
