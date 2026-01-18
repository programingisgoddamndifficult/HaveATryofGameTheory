# Game Theory Arcade

一个用小游戏方式展示博弈论理论的项目，包含多种经典模型和互动实验。

## Features

- 4 个小游戏：囚徒困境、胆小鬼/鹰鸽、石头剪刀布、公共物品
- 每个小游戏配套支付矩阵与概念提示
- 可调节 AI 策略与参数，观察均衡与收益变化

## Preview

直接打开 `index.html` 即可运行。

## Project Structure

```
GameTheory/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## How to Run

1. 进入项目目录。
2. 使用浏览器打开 `index.html`。

如需本地静态服务器（可选）：

```bash
python -m http.server 8000
```

浏览器打开 `http://localhost:8000`。

## Gameplay Guide

### 1) 囚徒困境
- 设置你的策略与对手策略，运行多回合实验。
- 观察占优策略与重复博弈下的互惠。

### 2) 胆小鬼/鹰鸽
- 选择强硬/退让，并调整对手风险偏好。
- 观察策略如何在高风险场景下摇摆。

### 3) 混合策略（石头剪刀布）
- 调整 AI 的混合策略比例，体验随机化的防守优势。
- 追踪胜负统计。

### 4) 公共物品
- 调整个人贡献与群体平均贡献，计算个体与社会收益。
- 观察搭便车与社会最优的矛盾。

## Concepts Covered

- 占优策略
- 纳什均衡
- 重复博弈
- 风险与协调
- 混合策略
- 公共物品与搭便车

## Notes

- 页面使用 Google Fonts；若离线运行可能会回退到系统字体。
- 所有互动逻辑均在 `script.js` 中。

## License

MIT
