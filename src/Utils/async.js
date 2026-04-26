const Async = (fn) => async (req, resizeBy, next) => {
  try {
    const data = await fn(req, resizeBy, next);
    return data;
  } catch (error) {
    console.log(error);
  }
};
