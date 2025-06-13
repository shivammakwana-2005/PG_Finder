export default function wrapAsync(fn) {
  return (req, res, next) => {
    try {
      fn(req, res, next);
    } catch (error) {
      console.log(error);
    }
  };
}
