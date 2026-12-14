const fs = require("node:fs");
const path = require("node:path");
const page = require("./taiwan-business-graduate-exam.json");

module.exports = () => {
  const canonical = new URL(page.path, "https://overseasuk.com");
  const cover = new URL(page.shareImageZh, canonical);
  cover.searchParams.set("v", page.socialImageVersion);
  const template = fs.readFileSync(path.join(__dirname, "taiwan-business-graduate-exam-template.html"), "utf8");
  const programmes = JSON.stringify(page.programmeGroups, null, 2).replace(/</g, "\\u003c");
  return template
    .replaceAll("__OTC_CANONICAL__", canonical.href)
    .replaceAll("__OTC_SHARE_URL__", cover.href)
    .replace("__OTC_ADMISSION_GROUPS__", () => programmes);
};
