const handleRequest = require("../server");

module.exports = (request, response) => {
  const url = new URL(request.url, "http://localhost");
  return handleRequest(request, response, url.pathname === "/api/index"
    ? "/" + (url.searchParams.get("__codeon_path") || "")
    : undefined);
};
