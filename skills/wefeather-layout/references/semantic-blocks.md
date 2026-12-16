# 9 种微信公众号安全语义块内联 HTML 配方

排版时按文章逻辑节奏挑选 2~4 种语义块组合使用（切忌每段都套框导致视觉疲劳），并将 `#1B5DFC` / `#F0F5FF` / `#D6E4FF` 替换为当前主题的主色、浅底与边框色。

## 1. 核心导读卡（Summary）
```html
<section style="margin: 16px 0 22px 0; padding: 14px 16px; background-color: #F0F5FF; border: 1px solid #D6E4FF; border-radius: 8px; box-sizing: border-box;">
  <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: 700; color: #1B5DFC; line-height: 1.4;">核心导读</p>
  <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.75;">用 2~3 句话提炼全文核心结论，帮读者 10 秒看懂价值。</p>
</section>
```

## 2. 重点提示 / 避坑警告框（Callout）
- 提示（tip）：主色 `#0D9488`，底色 `#F0FDFA`
- 信息（info）：主色 `#1B5DFC`，底色 `#F0F5FF`
- 避坑警告（warning）：主色 `#D97706`，底色 `#FFFBEB`
```html
<section style="margin: 18px 0; padding: 12px 15px; background-color: #FFFBEB; border-left: 4px solid #D97706; border-radius: 0 6px 6px 0; box-sizing: border-box;">
  <p style="margin: 0 0 4px 0; font-size: 14px; font-weight: 700; color: #B45309; line-height: 1.5;">避坑提醒</p>
  <p style="margin: 0; font-size: 14px; color: #374151; line-height: 1.75;">具体的注意事项或实操建议。</p>
</section>
```

## 3. 步骤流程卡（Steps）
```html
<section style="margin: 18px 0; padding: 14px 16px; background-color: #F8FAFC; border: 1px solid #E2E8F0; border-radius: 8px; box-sizing: border-box;">
  <p style="margin: 0 0 10px 0; font-size: 15px; font-weight: 700; color: #0F172A;">三步上手流程</p>
  <p style="margin: 0 0 8px 0; font-size: 14px; color: #334155; line-height: 1.7;"><strong style="color: #1B5DFC;">Step 1：</strong>第一步核心动作</p>
  <p style="margin: 0 0 8px 0; font-size: 14px; color: #334155; line-height: 1.7;"><strong style="color: #1B5DFC;">Step 2：</strong>第二步核心动作</p>
  <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.7;"><strong style="color: #1B5DFC;">Step 3：</strong>第三步验收结果</p>
</section>
```

## 4. 时间线与阶段演进（Timeline）
```html
<section style="margin: 18px 0; padding-left: 14px; border-left: 2px solid #D6E4FF; box-sizing: border-box;">
  <section style="margin: 0 0 12px 0;">
    <p style="margin: 0 0 2px 0; font-size: 14px; font-weight: 700; color: #1B5DFC;">阶段一 · 关键节点</p>
    <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.7;">阶段发生的变化与结果。</p>
  </section>
  <section style="margin: 0;">
    <p style="margin: 0 0 2px 0; font-size: 14px; font-weight: 700; color: #1B5DFC;">阶段二 · 关键节点</p>
    <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.7;">后续演进与结论。</p>
  </section>
</section>
```

## 5. 金句引文（Quote）
```html
<blockquote style="margin: 20px 0; padding: 14px 16px; background-color: #F9FAFB; border-left: 3px solid #1B5DFC; color: #374151; font-size: 15px; line-height: 1.8; box-sizing: border-box;">
  <p style="margin: 0;">提炼一句最值得读者划线转发的金句观点。</p>
  <p style="margin: 8px 0 0 0; font-size: 13px; color: #6B7280; text-align: right;">—— 出处或作者</p>
</blockquote>
```

## 6. 独立要点信息卡（Card）
```html
<section style="margin: 18px 0; padding: 14px 16px; background-color: #FFFFFF; border: 1px solid #E2E8F0; border-top: 3px solid #1B5DFC; border-radius: 6px; box-sizing: border-box;">
  <p style="margin: 0 0 8px 0; font-size: 15px; font-weight: 700; color: #0F172A;">要点卡片标题</p>
  <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.75;">放工具参数、核心指标或案例拆解要点。</p>
</section>
```

## 7. 方案对比表（Compare）
```html
<table style="width: 100%; border-collapse: collapse; margin: 18px 0; font-size: 13px; line-height: 1.65; color: #334155;">
  <thead>
    <tr style="background-color: #F0F5FF;">
      <th style="border: 1px solid #D6E4FF; padding: 8px 10px; text-align: left; color: #1B5DFC; font-weight: 700;">对比维度</th>
      <th style="border: 1px solid #D6E4FF; padding: 8px 10px; text-align: left; color: #1B5DFC; font-weight: 700;">方案 A</th>
      <th style="border: 1px solid #D6E4FF; padding: 8px 10px; text-align: left; color: #1B5DFC; font-weight: 700;">方案 B</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td style="border: 1px solid #E2E8F0; padding: 8px 10px; font-weight: 600;">核心差异</td>
      <td style="border: 1px solid #E2E8F0; padding: 8px 10px;">说明 A</td>
      <td style="border: 1px solid #E2E8F0; padding: 8px 10px;">说明 B</td>
    </tr>
  </tbody>
</table>
```

## 8. Q&A 问答对话块（Dialogue）
```html
<section style="margin: 18px 0; padding: 14px 16px; background-color: #F8FAFC; border-radius: 8px; box-sizing: border-box;">
  <p style="margin: 0 0 8px 0; font-size: 14px; font-weight: 700; color: #0F172A; line-height: 1.6;"><span style="color: #1B5DFC;">Q：</span>读者最关心的高频疑问？</p>
  <p style="margin: 0; font-size: 14px; color: #334155; line-height: 1.75;"><strong style="color: #0D9488;">A：</strong>简洁、直接、可落地的正面回答。</p>
</section>
```

## 9. 文末参考资料与注释（Footnote）
```html
<section style="margin: 24px 0 8px 0; padding-top: 12px; border-top: 1px dashed #CBD5E1; font-size: 12px; color: #64748B; line-height: 1.7; box-sizing: border-box;">
  <p style="margin: 0 0 4px 0; font-weight: 700; color: #475569;">参考资料</p>
  <p style="margin: 0;">1. 数据来源说明或延伸阅读</p>
</section>
```
