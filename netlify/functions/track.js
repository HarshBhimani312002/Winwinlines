const https = require("https");

exports.handler = async function (event) {
  const container = event.path.split("/").pop();
  const key = process.env.TRACKING_API_KEY;

  if (!key) {
    return {
      statusCode: 500,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ error: "TRACKING_API_KEY is not set" }),
    };
  }

  const url = `https://container-inventory-web-48705880498.asia-east1.run.app/api/v1/tracking/containers/${encodeURIComponent(container)}`;

  const options = {
    method: "GET",
    headers: {
      Accept: "application/json",
      // Authorization: `Bearer ${key}`,
      "x-api-key": key,
    },
  };

  return new Promise((resolve) => {
    https
      .get(url, options, (res) => {
        let body = "";
        res.on("data", (chunk) => (body += chunk));
        res.on("end", () => {
          resolve({
            statusCode: res.statusCode,
            headers: { "Content-Type": "application/json" },
            body: body,
          });
        });
      })
      .on("error", (err) => {
        resolve({
          statusCode: 500,
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ error: err.message }),
        });
      });
  });
};