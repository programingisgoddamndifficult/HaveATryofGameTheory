const navButtons = document.querySelectorAll('.nav-btn');
const panels = document.querySelectorAll('.game-panel');

navButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    navButtons.forEach((b) => b.classList.remove('active'));
    panels.forEach((p) => p.classList.remove('active'));
    btn.classList.add('active');
    document.getElementById(btn.dataset.target).classList.add('active');
  });
});

const pdAction = document.getElementById('pd-action');
const pdOpponent = document.getElementById('pd-opponent');
const pdRounds = document.getElementById('pd-rounds');
const pdRun = document.getElementById('pd-run');
const pdResult = document.getElementById('pd-result');
const pdRoundsLog = document.getElementById('pd-rounds-log');

const pdPayoffs = {
  C: { C: [3, 3], D: [0, 5] },
  D: { C: [5, 0], D: [1, 1] }
};

function pickAction(strategy, lastOpponent, memory) {
  if (strategy === 'C' || strategy === 'D') return strategy;
  if (strategy === 'random') return Math.random() < 0.5 ? 'C' : 'D';
  if (strategy === 'tft') return lastOpponent || 'C';
  if (strategy === 'grim') return memory.grimTriggered ? 'D' : 'C';
  return 'C';
}

pdRun.addEventListener('click', () => {
  const rounds = Number(pdRounds.value) || 1;
  let totalPlayer = 0;
  let totalOpponent = 0;
  let lastPlayer = null;
  let lastOpponent = null;
  const memory = { grimTriggered: false };
  const logs = [];

  for (let i = 1; i <= rounds; i += 1) {
    const playerMove = pickAction(pdAction.value, lastOpponent, memory);
    const opponentMove = pickAction(pdOpponent.value, lastPlayer, memory);

    if (pdOpponent.value === 'grim' && playerMove === 'D') {
      memory.grimTriggered = true;
    }

    const [pPay, oPay] = pdPayoffs[playerMove][opponentMove];
    totalPlayer += pPay;
    totalOpponent += oPay;
    lastPlayer = playerMove;
    lastOpponent = opponentMove;

    logs.push(`第 ${i} 轮：你 ${playerMove === 'C' ? '合作' : '背叛'} | 对手 ${opponentMove === 'C' ? '合作' : '背叛'} → ${pPay} / ${oPay}`);
  }

  const avgPlayer = (totalPlayer / rounds).toFixed(2);
  const avgOpponent = (totalOpponent / rounds).toFixed(2);

  pdResult.textContent = `总收益：你 ${totalPlayer}，对手 ${totalOpponent}；平均收益：你 ${avgPlayer}，对手 ${avgOpponent}。`;
  pdRoundsLog.innerHTML = logs.slice(-8).map((line) => `<div>${line}</div>`).join('');
});

const chickenChoices = document.querySelectorAll('#chicken .choice-btn');
const chickenRisk = document.getElementById('chicken-risk');
const chickenRiskValue = document.getElementById('chicken-risk-value');
const chickenPlay = document.getElementById('chicken-play');
const chickenResult = document.getElementById('chicken-result');
const chickenAdvice = document.getElementById('chicken-advice');

let chickenChoice = 'H';

const chickenPayoffs = {
  H: { H: [-2, -2], D: [4, 0] },
  D: { H: [0, 4], D: [2, 2] }
};

chickenChoices.forEach((btn) => {
  btn.addEventListener('click', () => {
    chickenChoices.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    chickenChoice = btn.dataset.choice;
  });
});

chickenRisk.addEventListener('input', () => {
  chickenRiskValue.textContent = `${chickenRisk.value}%`;
});

chickenPlay.addEventListener('click', () => {
  const risk = Number(chickenRisk.value) / 100;
  const opponent = Math.random() < risk ? 'H' : 'D';
  const [pPay, oPay] = chickenPayoffs[chickenChoice][opponent];

  const expectedH = risk * chickenPayoffs.H.H[0] + (1 - risk) * chickenPayoffs.H.D[0];
  const expectedD = risk * chickenPayoffs.D.H[0] + (1 - risk) * chickenPayoffs.D.D[0];
  const bestResponse = expectedH > expectedD ? '强硬' : '退让';

  chickenResult.textContent = `你选择了${chickenChoice === 'H' ? '强硬' : '退让'}，对手选择了${opponent === 'H' ? '强硬' : '退让'}。收益：你 ${pPay}，对手 ${oPay}。`;
  chickenAdvice.textContent = `根据对手风险偏好，当前最优回应是：${bestResponse}。`;
});

const rpsButtons = document.querySelectorAll('#rps .choice-btn');
const rpsPlay = document.getElementById('rps-play');
const rpsResult = document.getElementById('rps-result');
const rpsRock = document.getElementById('rps-rock');
const rpsPaper = document.getElementById('rps-paper');
const rpsScissors = document.getElementById('rps-scissors');
const rpsRockValue = document.getElementById('rps-rock-value');
const rpsPaperValue = document.getElementById('rps-paper-value');
const rpsScissorsValue = document.getElementById('rps-scissors-value');
const rpsNormalized = document.getElementById('rps-normalized');
const rpsWin = document.getElementById('rps-win');
const rpsDraw = document.getElementById('rps-draw');
const rpsLose = document.getElementById('rps-lose');

let rpsChoice = 'R';
let stats = { win: 0, draw: 0, lose: 0 };

function syncRpsLabels() {
  rpsRockValue.textContent = `${rpsRock.value}%`;
  rpsPaperValue.textContent = `${rpsPaper.value}%`;
  rpsScissorsValue.textContent = `${rpsScissors.value}%`;
  const total = Number(rpsRock.value) + Number(rpsPaper.value) + Number(rpsScissors.value);
  const norm = total === 0 ? [0, 0, 0] : [
    (Number(rpsRock.value) / total) * 100,
    (Number(rpsPaper.value) / total) * 100,
    (Number(rpsScissors.value) / total) * 100
  ];
  rpsNormalized.textContent = `归一化后概率：石头 ${norm[0].toFixed(0)}%，布 ${norm[1].toFixed(0)}%，剪刀 ${norm[2].toFixed(0)}%。`;
}

syncRpsLabels();

[rpsRock, rpsPaper, rpsScissors].forEach((slider) => {
  slider.addEventListener('input', syncRpsLabels);
});

rpsButtons.forEach((btn) => {
  btn.addEventListener('click', () => {
    rpsButtons.forEach((b) => b.classList.remove('active'));
    btn.classList.add('active');
    rpsChoice = btn.dataset.rps;
  });
});

function pickRpsAi() {
  const total = Number(rpsRock.value) + Number(rpsPaper.value) + Number(rpsScissors.value);
  const weights = total === 0 ? [1, 1, 1] : [Number(rpsRock.value), Number(rpsPaper.value), Number(rpsScissors.value)];
  const sum = weights.reduce((a, b) => a + b, 0);
  const roll = Math.random() * sum;
  if (roll < weights[0]) return 'R';
  if (roll < weights[0] + weights[1]) return 'P';
  return 'S';
}

function rpsOutcome(player, ai) {
  if (player === ai) return 'draw';
  if ((player === 'R' && ai === 'S') || (player === 'P' && ai === 'R') || (player === 'S' && ai === 'P')) return 'win';
  return 'lose';
}

rpsPlay.addEventListener('click', () => {
  const ai = pickRpsAi();
  const outcome = rpsOutcome(rpsChoice, ai);
  stats[outcome] += 1;
  rpsResult.textContent = `你出${rpsChoice === 'R' ? '石头' : rpsChoice === 'P' ? '布' : '剪刀'}，AI 出${ai === 'R' ? '石头' : ai === 'P' ? '布' : '剪刀'}，结果：${outcome === 'win' ? '胜利' : outcome === 'draw' ? '平局' : '失败'}。`;
  rpsWin.textContent = stats.win;
  rpsDraw.textContent = stats.draw;
  rpsLose.textContent = stats.lose;
});

const pgContribution = document.getElementById('pg-contribution');
const pgContributionValue = document.getElementById('pg-contribution-value');
const pgGroup = document.getElementById('pg-group');
const pgGroupValue = document.getElementById('pg-group-value');
const pgCalc = document.getElementById('pg-calc');
const pgResult = document.getElementById('pg-result');
const pgAdvice = document.getElementById('pg-advice');

const multiplier = 1.6;

pgContribution.addEventListener('input', () => {
  pgContributionValue.textContent = pgContribution.value;
});

pgGroup.addEventListener('input', () => {
  pgGroupValue.textContent = pgGroup.value;
});

pgCalc.addEventListener('click', () => {
  const player = Number(pgContribution.value);
  const othersAvg = Number(pgGroup.value);
  const total = player + othersAvg * 3;
  const publicReturn = total * multiplier;
  const individualReturn = publicReturn / 4;
  const payoff = individualReturn - player;
  const social = publicReturn - total;

  pgResult.textContent = `总贡献 ${total.toFixed(1)}，公共收益 ${publicReturn.toFixed(1)}。你拿回 ${individualReturn.toFixed(1)}，净收益 ${payoff.toFixed(1)}。社会净收益 ${social.toFixed(1)}。`;
  pgAdvice.textContent = payoff < 0 ? '个人理性可能倾向低贡献，但整体收益会下降。' : '在他人高贡献时，合作更容易形成。';
});
