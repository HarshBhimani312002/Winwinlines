require("dotenv").config();

const key = process.env.TRACKING_API_KEY;

module.exports = {
  devServer: {
    proxy: {
      "/api": {
        target:
          "https://container-inventory-web-48705880498.asia-east1.run.app",
        changeOrigin: true,
        secure: true,
        headers: {
          // Authorization: `Bearer ${key}`,
          "x-api-key": key,
        },
      },
    },
  },
};