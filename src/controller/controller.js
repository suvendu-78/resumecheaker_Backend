import Async from "../Utils/async.js";

const Signup = Async(async (req, res) => {
  const { Name, Email, Mob, Pdf, Add } = req.body;
  console.log(Name);
});
