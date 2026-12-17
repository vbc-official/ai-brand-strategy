<#
.SYNOPSIS
PowerShell runner for ai-brand-strategy.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Template', 'Validate')]
    [string]$Mode = 'Info',
    [string]$Path = ''
)

$ErrorActionPreference = 'Stop'
$SkillSlug = 'ai-brand-strategy'
$Fields = @('goal', 'context', 'audience', 'outputFormat')

$SuggestedPrompts = @(
    'Startup chuẩn bị ra mắt sản phẩm mới hoặc gọi vốn cần làm rõ câu chuyện thương hiệu và lý do tồn tại',
    'Doanh nghiệp đang gặp tình trạng thông điệp rời rạc giữa Sales, Marketing, Website và mạng xã hội (rebranding / brand refresh)',
    'Cần xác định phân khúc khách hàng mục tiêu, điểm khác biệt cạnh tranh (USP/POD) và hệ thống Messaging House để đội ngũ viết nội dung bám sát'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{ Slug = $SkillSlug; Title = 'AI Brand Strategy - Build brand positioning and messaging frameworks | Xây dựng định vị và thông điệp thương hiệu'; Fields = ($Fields -join ', ') } | Format-List
    }
    'Template' {
        $out = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($f in $Fields) { $tpl[$f] = '' }
        $tpl | ConvertTo-Json | Set-Content -Path $out -Encoding UTF8
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide -Path to JSON." }
        $obj = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @($Fields | Where-Object { [string]::IsNullOrWhiteSpace([string]$obj.$_) })
        [PSCustomObject]@{ Slug = $SkillSlug; Ready = ($missing.Count -eq 0); Missing = $missing } | ConvertTo-Json
    }
}
