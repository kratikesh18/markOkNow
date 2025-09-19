import { User } from "../models/user.model.js";

const authenticate = async (req, res) => {
  const { userId, password } = req.body;

  // console.log(req.body);
  if ((!userId, !password)) {
    return res.status(404).json({ message: "all fields are required" });
  }

  const userExist = await User.findOne({ userId });
  // console.log("printing the user ", userExist);

  if (!userExist) {
    return res.status(404).json({ message: "User not exist" });
  }

  // console.log(password == userExist.password);
  if (!(password == userExist.password)) {
    return res.status(404).json({ message: "Please provide correct password" });
  }

  return res.status(200).json({ message: "user validation successfull" });
};
export { authenticate };
