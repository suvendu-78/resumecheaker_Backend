import mongoose from "mongoose";
const userSchema = new mongoose.Schema(
  {
    Name: {
      type: String,
      require: true,
    },
    Email: {
      type: String,
      requer: true,
    },
    Add: {
      type: String,
      require: true,
    },
    Mob: {
      type: Number,
      require: true,
    },
    Password: {
      type: String,
      requer: true,
    },
    pdf: {
      type: String,
      requer: true,
    },
    RefrseToken: {
      type: String,
    },
  },
  { timestamps: true },
);

const User = mongoose.model("User", userSchema);
export default User;

userSchema.pre("save", async function (next) {
  if (this.isModified("Password")) {
    this.Password = await bcrypt.hash(this.Password, 10);
  }
  next();
});
userSchema.methods.isPasswordCorrect = async function (password) {
  const passwords = await bcrypt.compare(password, this.Password);
  return passwords;
};
userSchema.methods.Access_Token = async function () {
  const Access_Token = jwt.sign(
    {
      _id: this._id,
      email: this.email,
    },
    process.env.Access_Token_Key,
    {
      expiresIn: process.env.Access_Token_Expire_Time,
    },
  );
};
userSchema.methods.RefrseToken = async function () {
  const RefreshToke = jwt.sign(
    {
      _id: this._id,
      Email: this.Email,
    },
    process.env.Refresh_Token_Key,
    {
      expiersIn: process.env.Refresh_Token_Expire_Time,
    },
  );
};
