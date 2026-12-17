import fs from "node:fs";
import path from "node:path";

export interface AiSkillSpec {
  slug: string;
  title: string;
  description: string;
  prompts: string[];
  requiredFields: string[];
}

export const SKILL_SPEC: AiSkillSpec = {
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

export function createTemplate(): Record<string, string> {
  const out: Record<string, string> = {};
  for (const f of SKILL_SPEC.requiredFields) out[f] = "";
  return out;
}

export function validateInput(payload: Record<string, unknown>): { slug: string; ready: boolean; missing: string[] } {
  const missing = SKILL_SPEC.requiredFields.filter((f) => {
    const v = payload[f];
    return v === undefined || v === null || String(v).trim() === "";
  });
  return { slug: SKILL_SPEC.slug, ready: missing.length === 0, missing };
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  const args = process.argv.slice(2);
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    console.log(JSON.stringify(validateInput(parsed), null, 2));
  } else {
    console.log(JSON.stringify({ slug: SKILL_SPEC.slug, title: SKILL_SPEC.title, fields: SKILL_SPEC.requiredFields }, null, 2));
  }
}
