const menuCatalog = require("../constants/menuCatalog");

function getMenuCatalog(req, res) {
  res.json(menuCatalog);
}

module.exports = { getMenuCatalog };
