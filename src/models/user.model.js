// import { DataTypes } from "sequelize";
// import sequelize from "../config/db.js";
// import UserType from "./userType.model.js";
// const User = sequelize.define("User", {
//   id: { type: DataTypes.INTEGER, autoIncrement: true, primaryKey: true },
//   name: { type: DataTypes.STRING, allowNull: false },
//   email: { type: DataTypes.STRING, allowNull: false, unique: true },
//   password: { type: DataTypes.STRING, allowNull: false }
// }, {
//   tableName: "user", // fixes pluralization issue
//   timestamps: false  // remove createdAt, updatedAt if not needed
// });

// // const User = sequelize.define("User", {
// //   id: {
// //     type: DataTypes.INTEGER,
// //     autoIncrement: true,
// //     primaryKey: true,
// //   },
// //   name: {
// //     type: DataTypes.STRING,
// //     allowNull: false,
// //   },
// //   email: {
// //     type: DataTypes.STRING,
// //     allowNull: false,
// //     unique: true,
// //   },
// //   password: {
// //     type: DataTypes.STRING,
// //     allowNull: false,
// //   }
// // });

// // Associations
// UserType.hasMany(User, { foreignKey: "userTypeId" });
// User.belongsTo(UserType, { foreignKey: "userTypeId" });

// export default User;

// src/models/user.model.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";
import UserType from "./userType.model.js";

const User = sequelize.define("User", {
  userId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  companyId: {
    type: DataTypes.INTEGER,
    allowNull: true
  },
  userTypeId: {
    type: DataTypes.INTEGER,
    allowNull: false
  },
  fullName: {
    type: DataTypes.STRING(100),
    allowNull: false
  },
  email: {
    type: DataTypes.STRING(100),
    allowNull: true,
    unique: true
  },
  phone: {
    type: DataTypes.STRING(15),
    allowNull: true
  },
  passwordHash: {
    type: DataTypes.STRING(255),
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM("Active", "Inactive"),
    defaultValue: "Active"
  },
  createdBy: DataTypes.INTEGER,
  createdDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  lastModifiedBy: DataTypes.INTEGER,
  lastModifiedDate: DataTypes.DATE
}, {
  tableName: "user",
  timestamps: false
});

// Associations
UserType.hasMany(User, { foreignKey: "userTypeId" });
User.belongsTo(UserType, { foreignKey: "userTypeId" });

export default User;


