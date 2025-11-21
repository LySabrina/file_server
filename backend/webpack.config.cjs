const path = require("path");

module.exports = {
  entry: "./src/index.ts", // Specifies the file webpack will look to start making dependency
  output: {
    // what the result single bundled js file will be called and location to where it is stored by using path
    filename: "./bundle.js",
    path: path.resolve(__dirname, "dist"),
  },

  devtool: "source-map",

  resolve: {
    extensions: ["", ".webpack.js", ".ts", ".js"],
  },
  module: {
    // specify how we are going to deal with different files
    rules: [
      //look at each files and look at its extensions. Based on the extension, use a specific loader, and look inside a specific direty
      {
        test: /\.tsx?$/,
        loader: "ts-loader",
        include: [path.resolve(__dirname, "src")],
      },
      {
        test: /\.js$/,
        loader: "source-map-loader",
        include: [path.resolve(__dirname, "src")],
      },
    ],
  },
};
