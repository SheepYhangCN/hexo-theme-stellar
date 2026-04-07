/* global hexo */
"use strict";

const metadata = require("../lib/theme-metadata");

hexo.extend.helper.register("stellar_info", function(args) {
  // fork 仓库地址（保持 fork 定制行为）
  const repo = "https://github.com/SheepYhangCN/hexo-theme-stellar";
  if (!args) {
    return repo;
  } else if (args === "name") {
    return metadata.name;
  } else if (args === "version") {
    return metadata.version;
  } else if (args === "homepage") {
    return metadata.homepage;
  } else if (args === "issues") {
    return `${repo}/issues/`;
  } else if (args === "tree") {
    return `${repo}/tree/main`;
  } else if (args === "main_css") {
    return metadata.assets.mainCss;
  } else if (args === "main_js") {
    return metadata.assets.mainJs;
  }
  return "";
});
