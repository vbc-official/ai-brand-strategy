# AI Brand Strategy

> **EN:** Build brand positioning and messaging frameworks | **VI:** Xây dựng định vị và thông điệp thương hiệu
> **Target Users / Đối tượng:** Startups, Businesses / Startup, doanh nghiệp | **Group:** Có thể thu phí | **Categories:** `New Skills, Business, Marketing`

Build brand positioning and messaging frameworks. Xây dựng định vị và thông điệp thương hiệu.

---

## When to Use / Khi nào sử dụng

- Startup chuẩn bị ra mắt sản phẩm mới hoặc gọi vốn cần làm rõ câu chuyện thương hiệu và lý do tồn tại.
- Doanh nghiệp đang gặp tình trạng thông điệp rời rạc giữa Sales, Marketing, Website và mạng xã hội (rebranding / brand refresh).
- Cần xác định phân khúc khách hàng mục tiêu, điểm khác biệt cạnh tranh (USP/POD) và hệ thống **Messaging House** để đội ngũ viết nội dung bám sát.
- Cần xây dựng **Tone of Voice (ToV)** chuẩn mực và danh sách **Tagline** đã qua sàng lọc để chạy chiến dịch.
- Cần đồng bộ hóa tài liệu định vị thương hiệu để bàn giao cho agency thiết kế bộ nhận diện (Visual Identity) hoặc chạy quảng cáo chuyển đổi.

## Workflow / Quy trình thực hiện

1. Phân tích bối cảnh & Khoảng trống định vị (Market & Competitor Audit)
2. Xây dựng Brand Golden Circle & Brand Archetype
3. Chốt Brand Positioning Statement
4. Kiến tạo Messaging House (Ngôi nhà thông điệp)
5. Ma trận Tone of Voice (ToV) & Kiểm thử Tagline

## Inside This Skill / Tài liệu bên trong

- [skills/ai-brand-strategy/SKILL.md](./skills/ai-brand-strategy/SKILL.md) - Operating manual, Smart Defaults, output blueprint, and validation checklist.
- [skills/ai-brand-strategy/references/templates.md](./skills/ai-brand-strategy/references/templates.md) - Copy-ready English & Vietnamese templates and worked examples.

---

## Installation / Cài đặt

```bash
git clone https://github.com/vbc-official/ai-brand-strategy.git
```

### Antigravity (Plugin)
Copy `ai-brand-strategy/` into your plugins directory / Chép thư mục `ai-brand-strategy/` vào:
- **Windows:** `%USERPROFILE%\.gemini\config\plugins\ai-brand-strategy\`
- **macOS / Linux:** `~/.gemini/config/plugins/ai-brand-strategy/`

### Antigravity / Gemini CLI / Claude Code / Codex / Cursor (Standalone Skill)
Copy `skills/ai-brand-strategy/` into `~/.gemini/config/skills/`, `~/.claude/skills/`, or `.agents/skills/` in your project.

---

## Core Capabilities & Functional Overview / Chức năng Cốt lõi

1. **Structured AI Execution:** Loads the full operating manual in `skills/ai-brand-strategy/SKILL.md` and bilingual templates in `skills/ai-brand-strategy/references/templates.md`.
2. **Input Schema Validation:** Validates required context fields (`goal`, `context`, `audience`, `outputFormat`) before execution.
3. **5-Language CLI Tooling (`scripts/`):** Ships ready-to-run utilities in **Python, TypeScript, JavaScript, Shell, and PowerShell**.

### Sample Prompts / Câu lệnh mẫu
- *"Startup chuẩn bị ra mắt sản phẩm mới hoặc gọi vốn cần làm rõ câu chuyện thương hiệu và lý do tồn tại"*
- *"Doanh nghiệp đang gặp tình trạng thông điệp rời rạc giữa Sales, Marketing, Website và mạng xã hội (rebranding / brand refresh)"*
- *"Cần xác định phân khúc khách hàng mục tiêu, điểm khác biệt cạnh tranh (USP/POD) và hệ thống Messaging House để đội ngũ viết nội dung bám sát"*

## Multi-Language CLI Runners (`scripts/`)

| Language | File | Sample Commands |
| :--- | :--- | :--- |
| **Python** | `scripts/run_skill.py` | `python scripts/run_skill.py --template input.json` / `--validate input.json` |
| **TypeScript** | `scripts/skill_runner.ts` | `node scripts/skill_runner.ts --validate input.json` |
| **JavaScript** | `scripts/validate_skill.js` | `node scripts/validate_skill.js --template input.json` |
| **Shell (Bash)** | `scripts/quickstart.sh` | `bash scripts/quickstart.sh --info` |
| **PowerShell** | `scripts/Invoke-Skill.ps1` | `pwsh -File scripts/Invoke-Skill.ps1 -Mode Info` |

---

## License / Giấy phép

Released under the **[MIT License](./LICENSE)** - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
Published by [Vietnam Enterprise Community Development Co., Ltd. (VBC)](https://github.com/vbc-official).
