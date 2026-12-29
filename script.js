
const questions = [
  {q:"你和朋友約好出門，對方突然傳訊息說：「我有件事想跟你說。」",d:"think",a:["先分析可能發生什麼事","直接詢問對方怎麼了","直覺覺得可能不是好事","等對方自己說明"],s:[2,1,-1,-2]},
  {q:"看到一篇引起爭議的網路貼文，你通常會？",d:"think",a:["找其他資料確認內容","看看大家怎麼討論","先依照自己的感覺判斷","覺得有趣就看，不急著下結論"],s:[2,1,-1,-2]},
  {q:"要選擇一個沒參加過的活動企劃，你會？",d:"think",a:["先研究內容和可行性","問問有經驗的人","選自己直覺感興趣的","直接挑看起來最有趣的"],s:[2,1,-1,-2]},
  {q:"朋友正在向你抱怨一件事，你第一個反應是？",d:"think",a:["幫忙找出問題的原因","先問清楚事情的前因後果","先感受對方現在的心情","陪對方吐槽，讓他舒服一點"],s:[2,1,-1,-2]},
  {q:"你發現自己以前深信不疑的事情可能是錯的，你會？",d:"think",a:["整理證據，重新修正想法","找人討論不同觀點","有點失落，但願意接受","先放著，等自己慢慢想通"],s:[2,1,-1,-2]},
  {q:"參加一場幾乎沒有熟人的聚會，你通常會？",d:"social",a:["主動找人聊天認識新朋友","先找看起來好相處的人聊聊","觀察一下大家的互動","找個舒服的位置待著"],s:[2,1,-1,-2]},
  {q:"朋友們正在討論週末出遊，你會？",d:"social",a:["直接加入討論、提出想法","等有熟悉的話題再加入","先聽大家的計畫","自己安排也完全沒問題"],s:[2,1,-1,-2]},
  {q:"有個不認識的人突然在網路上私訊你，你會？",d:"social",a:["自然地開始聊天","先確認對方是誰再決定","觀察對方的訊息和語氣","想回覆，但常常不知道怎麼開頭"],s:[2,1,-1,-2]},
  {q:"團體作業要分組時，你通常會？",d:"social",a:["主動找人組隊","先找認識的人一起","等別人邀請","觀察一下還有哪些人沒組隊"],s:[2,1,-1,-2]},
  {q:"一群朋友聚在一起，大家突然都很安靜，你會？",d:"social",a:["主動開個話題","找其中一個人聊天","不覺得安靜有什麼問題","其實滿享受沒人吵的時刻"],s:[2,1,-1,-2]},
  {q:"老師宣布下週要交一份報告，你通常會？",d:"action",a:["今天就開始動手","先完成大綱和基本架構","想清楚怎麼做比較好再開始","等靈感來了再說"],s:[2,1,-1,-2]},
  {q:"原本安排好的週末計畫突然取消，你會？",d:"action",a:["馬上安排新的活動","找朋友討論還能做什麼","重新規劃剩下的時間","乾脆在家休息"],s:[2,1,-1,-2]},
  {q:"想買一樣價格不便宜的東西，你會？",d:"action",a:["真的喜歡就買","先比較不同品牌","研究評價和實用性","放進購物車，過幾天再決定"],s:[2,1,-1,-2]},
  {q:"突然發現一個很有興趣的新嗜好，你會？",d:"action",a:["立刻找機會試試看","先找一些入門教學","研究一陣子再開始","先收藏資料，開始時間另議"],s:[2,1,-1,-2]},
  {q:"朋友臨時邀請你參加從沒去過的活動，你會？",d:"action",a:["有興趣就直接答應","先問清楚活動內容","確認時間和其他安排","想很久，最後可能還是待在家"],s:[2,1,-1,-2]},
  {q:"遇到一件必須解決、但有點麻煩的事，你會？",d:"action",a:["先做再說，邊做邊調整","找個人一起處理","列出步驟再開始","等自己準備好再面對"],s:[2,1,-1,-2]}
];

const personalities = [
  {id:"ROC",name:"冷靜觀察家",color:"#87977d",tag:"理性 × 觀察 × 謹慎",quote:"先別急，我想確認幾件事。",desc:"你習慣先理解局面，再決定要不要投入。比起立刻表態，你更在意資訊是否完整、事情是否合理。",strength:"思路清楚、觀察細膩、做事穩定。",care:"有時候想得太周全，反而讓開始變得困難。",social:"你不一定話多，但通常能注意到別人忽略的細節。",hidden:"其實不是沒情緒，只是習慣先把情緒收好。",review:"研究員評語：腦內已經開完三場會議，嘴上只說「我再看看」。"},
  {id:"ROA",name:"隨性冒險家",color:"#b59a72",tag:"理性 × 觀察 × 行動",quote:"想清楚方向，就出發吧。",desc:"你會觀察環境、評估狀況，但不喜歡一直停在原地。你重視自由，也願意把想法變成實際經驗。",strength:"適應力好、反應靈活、敢於嘗試。",care:"偶爾容易低估準備和收尾的重要性。",social:"你可以自在獨處，也能在有共同興趣時快速打開話題。",hidden:"看似隨性，其實心裡有自己的判斷標準。",review:"研究員評語：計畫有做，只是計畫本人也不知道你何時會出發。"},
  {id:"REC",name:"社交策劃師",color:"#8298ad",tag:"理性 × 互動 × 謹慎",quote:"大家先交換一下資訊。",desc:"你擅長在互動中整理資訊，會留意團體狀況，也希望事情有合理安排。",strength:"溝通有條理、善於協調、可靠。",care:"容易把太多人的需求都放進自己的待辦清單。",social:"你能主動建立連結，也會替彼此保留舒服的界線。",hidden:"你看起來很會安排，其實也希望有人替你安排一次。",review:"研究員評語：聚會還沒開始，你已經默默想好備案 B 和 C。"},
  {id:"REA",name:"行動指揮官",color:"#bd8990",tag:"理性 × 互動 × 行動",quote:"先做出成果，再來微調。",desc:"你喜歡明確目標，也不怕站出來推動事情。遇到問題時，你傾向把討論轉成下一步行動。",strength:"執行力強、果斷、擅長帶動進度。",care:"有時候速度太快，可能忘了確認其他人的步調。",social:"你常成為團體裡推進事情的人，適合和願意溝通的人合作。",hidden:"你不只在意成果，也很在意自己是否真的幫上忙。",review:"研究員評語：別人還在讀題，你已經做到第三小題。"},
  {id:"IOC",name:"敏銳觀察者",color:"#9aa58b",tag:"直覺 × 觀察 × 謹慎",quote:"有些細節，我就是會注意到。",desc:"你對氣氛和細節相當敏感，常能察覺話語之外的訊息。做決定前，你需要一點時間確認自己的感受。",strength:"感受細膩、觀察敏銳、富有同理心。",care:"容易反覆琢磨別人的反應，替自己增加壓力。",social:"你傾向先觀察再靠近，但熟悉後會展現真實又細膩的一面。",hidden:"你記得很多小事，只是不一定會說出來。",review:"研究員評語：別人說「沒事」，你已經注意到語氣少了 0.3 度。"},
  {id:"IOA",name:"自由漫遊者",color:"#c0a36d",tag:"直覺 × 觀察 × 行動",quote:"人生又不是只有一條路。",desc:"你跟著好奇心探索世界，重視個人空間，也願意在感覺對的時候採取行動。",strength:"想像力豐富、彈性高、願意探索。",care:"興趣太多時，可能同時開了很多新坑。",social:"你不一定主動融入每個圈子，但能和尊重自由的人相處得很好。",hidden:"你看似不受拘束，其實對喜歡的事很有熱情。",review:"研究員評語：收藏了 27 個新興趣，正在研究第 28 個。"},
  {id:"IEC",name:"共感協調者",color:"#a49ab5",tag:"直覺 × 互動 × 謹慎",quote:"我想先知道大家的感受。",desc:"你重視關係中的感受與平衡，會留意別人的需要，也希望溝通能讓彼此都被理解。",strength:"善於傾聽、體貼、擅長緩和氣氛。",care:"不要為了維持和諧，把自己的需求一直往後放。",social:"你通常願意靠近別人，也會努力讓團體裡的人感到自在。",hidden:"你也需要被照顧，只是不一定會主動開口。",review:"研究員評語：大家都被安慰到了，只有你的休息時間失蹤了。"},
  {id:"IEA",name:"熱烈探索者",color:"#c58b68",tag:"直覺 × 互動 × 行動",quote:"先去看看，答案路上再找。",desc:"你容易被新鮮事物吸引，喜歡分享感受，也常把氣氛和行動一起帶起來。",strength:"熱情、有感染力、勇於嘗試。",care:"熱情衝太快時，記得留意自己的體力和別人的節奏。",social:"你通常樂於認識新朋友，也擅長讓相處變得有趣。",hidden:"你不只想體驗新事物，也希望有人願意一起分享。",review:"研究員評語：人生沒有導航沒關係，你有一整群被你揪出門的人。"}
];

let currentQ = 0;
const answersChosen = Array(questions.length).fill(null);
let lastResult = null;

function showSection(id) {
  document.querySelectorAll("main > section")
    .forEach(s => s.classList.add("hidden"));

  const target = document.getElementById(id);
  if (target) target.classList.remove("hidden");

  window.scrollTo({top:0,behavior:"smooth"});
}

function startQuiz() {
  currentQ = 0;
  answersChosen.fill(null);
  showSection("quiz");
  renderQuestion();
}

function renderQuestion() {
  const item = questions[currentQ];

  document.getElementById("qmeta").textContent =
    `QUESTION ${String(currentQ+1).padStart(2,"0")} / 16`;

  document.getElementById("question").textContent = item.q;

  document.getElementById("progress").style.width =
    `${((currentQ+1)/16)*100}%`;

  const box = document.getElementById("answers");
  box.innerHTML = "";

  item.a.forEach((answer,i) => {
    const button = document.createElement("button");

    button.type = "button";
    button.className =
      "answer" + (answersChosen[currentQ] === i ? " selected" : "");

    button.innerHTML =
      `<span class="answer-letter">${"ABCD"[i]}</span><span></span>`;

    button.querySelector("span:last-child").textContent = answer;

    button.addEventListener("click", () => {
      answersChosen[currentQ] = i;
      renderQuestion();
    });

    box.appendChild(button);
  });

  const prev = document.querySelector(".quiz-actions .ghost");
  prev.disabled = currentQ === 0;
  prev.style.opacity = currentQ === 0 ? ".45" : "1";

  document.getElementById("nextBtn").textContent =
    currentQ === 15 ? "查看研究報告 →" : "下一題 →";
}

function prevQ() {
  if (currentQ > 0) {
    currentQ--;
    renderQuestion();
  }
}

function nextQ() {
  if (answersChosen[currentQ] === null) {
    alert("先選一個最接近你平常反應的答案吧！");
    return;
  }

  if (currentQ < 15) {
    currentQ++;
    renderQuestion();
  } else {
    calculateResult();
  }
}

function calculateResult() {
  const scores = {think:0,social:0,action:0};

  questions.forEach((q,i) => {
    scores[q.d] += q.s[answersChosen[i]];
  });

  const choose = (key,positive,negative) =>
    scores[key] >= 0 ? positive : negative;

  const code =
    choose("think","R","I") +
    choose("social","E","O") +
    choose("action","A","C");

  const map = {
    "ROC":0,"ROA":1,"REC":2,"REA":3,
    "IOC":4,"IOA":5,"IEC":6,"IEA":7
  };

  lastResult = personalities[map[code]];

  renderResult(lastResult);
  showSection("result");
}

function renderResult(p) {
  const el = document.getElementById("resultContent");

  el.innerHTML = `
    <div class="result-kicker">YOUR PERSONALITY FILE / 001</div>

    <div class="result-title">
      <span class="result-dot" style="background:${p.color}"></span>
      <h2>${p.name}</h2>
    </div>

    <p class="result-tag">${p.tag}</p>

    <blockquote>「${p.quote}」</blockquote>

    <p>${p.desc}</p>

    <div class="result-grid">
      <div>
        <h3>你的優勢</h3>
        <p>${p.strength}</p>
      </div>

      <div>
        <h3>需要留意</h3>
        <p>${p.care}</p>
      </div>

      <div>
        <h3>人際關係</h3>
        <p>${p.social}</p>
      </div>

      <div>
        <h3>不太明顯的一面</h3>
        <p>${p.hidden}</p>
      </div>
    </div>

    <p class="research-note">${p.review}</p>

    <p class="result-disclaimer">
      本測驗為趣味自我探索，不是心理診斷或專業人格量表。
    </p>
  `;
}

function renderAtlas() {
  const box = document.getElementById("atlasCards");
  box.innerHTML = "";

  personalities.forEach((p,i) => {
    const card = document.createElement("article");

    card.className = "person-card";
    card.style.setProperty("--person-color",p.color);

    card.innerHTML = `
      <div class="person-number">FILE / 00${i+1}</div>
      <div class="person-symbol">
        ${["⌕","✧","▤","◈","❧","☼","✿","✳"][i]}
      </div>
      <h3>${p.name}</h3>
      <p>${p.tag}</p>

      <button type="button" class="text-button">
        查看人格介紹 →
      </button>

      <div class="person-detail hidden">
        <p>${p.desc}</p>
        <p><strong>優勢：</strong>${p.strength}</p>
        <p><strong>留意：</strong>${p.care}</p>
        <p>${p.review}</p>
      </div>
    `;

    card.querySelector("button").addEventListener("click", () => {
      const detail = card.querySelector(".person-detail");
      detail.classList.toggle("hidden");

      card.querySelector("button").textContent =
        detail.classList.contains("hidden")
        ? "查看人格介紹 →"
        : "收起介紹 ↑";
    });

    box.appendChild(card);
  });
}

function initMatchSelects() {
  ["typeA","typeB"].forEach(id => {
    const select = document.getElementById(id);
    select.innerHTML = "";

    personalities.forEach((p,i) => {
      const option = document.createElement("option");
      option.value = i;
      option.textContent = p.name;
      select.appendChild(option);
    });
  });

  document.getElementById("typeA").value = "0";
  document.getElementById("typeB").value = "7";
}

function showMatch() {
  const a = personalities[
    Number(document.getElementById("typeA").value)
  ];

  const b = personalities[
    Number(document.getElementById("typeB").value)
  ];

  const i = personalities.indexOf(a);
  const j = personalities.indexOf(b);

  const same = i === j;

  const shared = a.tag.split(" × ")
    .filter(x => b.tag.includes(x));

  const score = same
    ? 92
    : Math.min(97,Math.max(62,78+shared.length*5+((i*7+j*11)%9)-4));

  const strengths = [
    `${a.name}擅長${a.strength.split("、")[0]}，${b.name}則帶來${b.strength.split("、")[0]}。`,
    `兩人都重視${shared.length ? shared.join("與") : "彼此不同的觀點"}，容易在交流中找到共同語言。`,
    same
      ? "相似的節奏讓彼此容易理解，也可能一起陷入相同盲點。"
      : "不同的習慣能互相補位，前提是不要把自己的方式當成唯一正解。"
  ];

  const friction = same
    ? "太相似有時也會放大共同的盲點；兩個人都需要記得主動提出不同看法。"
    : `${a.name}可能會覺得${b.name}「${b.care.split("。")[0]}」；而${b.name}也可能不太理解${a.name}「${a.care.split("。")[0]}」。`;

  const mode = same
    ? "像兩個使用同款說明書的人，溝通成本低，但偶爾需要有人負責提出新玩法。"
    : `適合一起做需要${a.tag.split(" × ")[0]}和${b.tag.split(" × ")[2]}的事。${a.name}可以提供自己的觀察，${b.name}則能帶來不同的節奏。`;

  const verdicts = [
    "一個負責想清楚，一個負責讓事情真的發生。",
    "你們的默契可能不是同步，而是剛好接得住對方。",
    "相處守則：不要把對方的不同，誤認成故意找麻煩。",
    "研究員提醒：友情不是專案管理，但偶爾真的需要開會。"
  ];

  const verdict = same
    ? "研究員評語：兩個自己遇到自己，終於有人懂那些奇怪堅持。"
    : verdicts[(i*3+j*5)%verdicts.length];

  document.getElementById("matchResult").innerHTML = `
    <div class="match-report">
      <div class="match-score">${score}<small> / 100</small></div>

      <div class="match-label">
        友情相性指數 · ${same ? "同頻共振" : shared.length >= 2 ? "共同點不少" : "互補型組合"}
      </div>

      <h3>${a.name} × ${b.name}</h3>

      <h4>相處優勢</h4>
      <ul>${strengths.map(x=>`<li>${x}</li>`).join("")}</ul>

      <h4>容易產生的摩擦</h4>
      <p>${friction}</p>

      <h4>友情相處模式</h4>
      <p>${mode}</p>

      <p class="research-note">${verdict}</p>

      <small>相性指數為趣味設定，不代表真實關係預測。</small>
    </div>
  `;
}

document.addEventListener("DOMContentLoaded", () => {
  renderAtlas();
  initMatchSelects();
});
