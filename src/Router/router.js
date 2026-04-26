import { Router } from "express";
import Signup from "../controller/controller.js";
const Router = Router();

Router.route("/signup").post(Signup);

export default Router;
