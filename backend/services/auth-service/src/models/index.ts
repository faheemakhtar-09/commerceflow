import User from "./user.model.js";
import Role from "./role.model.js";
import Otp from "./otp.model.js";
import RefreshToken from "./refresh-token.model.js";

Role.hasMany(User, {
  foreignKey: "roleId",
  as: "users",
});

User.belongsTo(Role, {
  foreignKey: "roleId",
  as: "role",
});

User.hasMany(Otp, {
  foreignKey: "userId",
  as: "otps",
});

Otp.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

User.hasMany(RefreshToken, {
  foreignKey: "userId",
  as: "refreshTokens",
});

RefreshToken.belongsTo(User, {
  foreignKey: "userId",
  as: "user",
});

export {
  User,
  Role,
  Otp,
  RefreshToken,
};