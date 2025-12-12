# 熱量計算機 (Calories Calculator)

一個基於 Vue 3 的熱量計算應用程式，可以計算您的 BMR (基礎代謝率) 和 TDEE (總熱量消耗)。

## 功能

- 計算 BMR (基礎代謝率) - 使用 Mifflin-St Jeor 公式
- 計算 TDEE (總熱量消耗) - 根據活動量計算
- 現代化的 UI 設計
- 響應式設計，支援各種裝置

## 技術棧

- Vue 3
- Vue Router
- Pinia (狀態管理)
- Vite (建置工具)

## 安裝

```bash
npm install
```

## 開發

```bash
npm run dev
```

## 建置

```bash
npm run build
```

## 預覽建置結果

```bash
npm run preview
```

## 計算公式

### BMR (基礎代謝率)
使用 Mifflin-St Jeor 公式：
- **男性**: BMR = 10 × 體重(kg) + 6.25 × 身高(cm) - 5 × 年齡(歲) + 5
- **女性**: BMR = 10 × 體重(kg) + 6.25 × 身高(cm) - 5 × 年齡(歲) - 161

### TDEE (總熱量消耗)
TDEE = BMR × 活動係數

活動係數：
- 1.2 - 久坐不動（幾乎不運動）
- 1.375 - 輕度活動（每週運動 1-3 天）
- 1.55 - 中度活動（每週運動 3-5 天）
- 1.725 - 高度活動（每週運動 6-7 天）
- 1.9 - 極高度活動（每天劇烈運動）

