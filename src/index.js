import App from "./App.js";
import Data from "./DB/dtabase.js";

Data()
  .then(() => {
    App.listen(process.env.PORT, () => {
      console.log("database connected successfully");
    });
  })
  .catch((error) => {
    console.log(error);
  });
