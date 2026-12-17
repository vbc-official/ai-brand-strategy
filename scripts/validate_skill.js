#!/usr/bin/env node
"use strict";

const fs = require("fs");
const path = require("path");
const SKILL_SPEC = {
  "slug": "ai-brand-strategy",
  "title": "AI Brand Strategy - Build brand positioning and messaging frameworks | Xây dựng định vị và thông điệp thương hiệu",
  "description": "Build brand positioning and messaging frameworks. Xây dựng định vị và thông điệp thương hiệu. Target: Startups, Businesses / Startup, doanh nghiệp.",
  "prompts": [
    "Startup chuẩn bị ra mắt sản phẩm mới hoặc gọi vốn cần làm rõ câu chuyện thương hiệu và lý do tồn tại",
    "Doanh nghiệp đang gặp tình trạng thông điệp rời rạc giữa Sales, Marketing, Website và mạng xã hội (rebranding / brand refresh)",
    "Cần xác định phân khúc khách hàng mục tiêu, điểm khác biệt cạnh tranh (USP/POD) và hệ thống Messaging House để đội ngũ viết nội dung bám sát"
  ],
  "requiredFields": [
    "goal",
    "context",
    "audience",
    "outputFormat"
  ]
};

function buildTemplate() {
  const tpl = {};
  for (const f of SKILL_SPEC.requiredFields) tpl[f] = "";
  return tpl;
}

function validateInput(payload) {
  const missing = SKILL_SPEC.requiredFields.filter((f) => payload[f] === undefined || payload[f] === null || String(payload[f]).trim() === "");
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (require.main === module) {
  const args = process.argv.slice(2);
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    fs.writeFileSync(path.resolve(args[tplIdx + 1]), JSON.stringify(buildTemplate(), null, 2) + "\n", "utf8");
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
module.exports = { SKILL_SPEC, buildTemplate, validateInput };
