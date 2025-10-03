// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import User from "../models/user.model.js";
// import UserType from "../models/userType.model.js";

// export const register = async ({ name, email, password, role }) => {
//   const existingUser = await User.findOne({ where: { email } });
//   if (existingUser) throw new Error("User already exists");

//   const hashedPassword = await bcrypt.hash(password, 10);

//   // Find or create role
//   let userType = await UserType.findOne({ where: { role } });
//   if (!userType) {
//     userType = await UserType.create({ role });
//   }

//   const user = await User.create({
//     name,
//     email,
//     password: hashedPassword,
//     userTypeId: userType.id,
//   });

//   return user;
// };

// export const login = async ({ email, password }) => {
//   const user = await User.findOne({ where: { email }, include: [UserType] });
//   if (!user) throw new Error("User not found");

//   const validPass = await bcrypt.compare(password, user.password);
//   if (!validPass) throw new Error("Invalid credentials");

//   const token = jwt.sign(
//     { id: user.id, role: user.UserType.role },
//     process.env.JWT_SECRET,
//     { expiresIn: "1d" }
//   );

//   return { token, user };
// };
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import User from "../models/user.model.js";
import UserType from "../models/userType.model.js";

export const register = async ({ fullName, email, password, typeName }) => {
  // Check if user exists
  const existingUser = await User.findOne({ where: { email } });
  if (existingUser) throw new Error("User already exists");

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Find or create user type
  let userType = await UserType.findOne({ where: { typeName } });
  if (!userType) {
    userType = await UserType.create({ typeName });
  }

  // Create user
  const user = await User.create({
    fullName,
    email,
    passwordHash: hashedPassword,
    userTypeId: userType.userTypeId
  });

  return user;
};

export const login = async ({ email, password }) => {
  // Find user and include UserType
  const user = await User.findOne({
    where: { email },
    include: [
      {
        model: UserType,
        attributes: ["typeName"]
      }
    ]
  });

  if (!user) throw new Error("User not found");

  const validPass = await bcrypt.compare(password, user.passwordHash);
  if (!validPass) throw new Error("Invalid credentials");

  // Create JWT
  const token = jwt.sign(
    { id: user.userId, role: user.UserType?.typeName },
    process.env.JWT_SECRET,
    { expiresIn: "1d" }
  );

  // Return user info + token
  return {
    token,
    user: {
      userId: user.userId,
      fullName: user.fullName,
      email: user.email,
      role: user.UserType?.typeName
    }
  };
};
