import User from "./user.model.js";
import Role from "./role.model.js";
import EmailVerificationOtp from "./email-verification-otp.model.js";

Role.hasMany(User, {
  foreignKey: "roleId",
  as: "users",
});

User.belongsTo(Role, {
  foreignKey: "roleId",
  as: "role",
});

User.hasMany(EmailVerificationOtp, {
  foreignKey: "userId",
  as: "emailOtps",
});

EmailVerificationOtp.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

export {
  User,
  Role,
  EmailVerificationOtp,
};