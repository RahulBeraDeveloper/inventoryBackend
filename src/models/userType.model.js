// import { DataTypes } from "sequelize";
// import sequelize from "../config/db.js";

// const UserType = sequelize.define("UserType", {
//   id: {
//     type: DataTypes.INTEGER,
//     autoIncrement: true,
//     primaryKey: true,
//   },
//   role: {
//     type: DataTypes.STRING,
//     allowNull: false, // "admin", "staff", etc.
//   }
// });

// export default UserType;
// src/models/userType.model.js
import { DataTypes } from "sequelize";
import sequelize from "../config/db.js";

const UserType = sequelize.define("UserType", {
  userTypeId: {
    type: DataTypes.INTEGER,
    autoIncrement: true,
    primaryKey: true
  },
  typeName: {
    type: DataTypes.STRING(50),
    allowNull: false
  },
  description: {
    type: DataTypes.STRING(255),
    allowNull: true
  },
  createdBy: DataTypes.INTEGER,
  createdDate: {
    type: DataTypes.DATE,
    defaultValue: DataTypes.NOW
  },
  lastModifiedBy: DataTypes.INTEGER,
  lastModifiedDate: DataTypes.DATE
}, {
  tableName: "userType",
  timestamps: false
});

export default UserType;
