const upcomingEvents = [
  {
    title: "高尾山清晨纵走",
    date: "2026-07-12",
    difficulty: "初级",
    seats: "剩余 8 席",
    status: "开放中",
    route: "高尾山口站 - 稻荷山路线 - 山顶 - 1号路下山",
    duration: "约 4.5 小时",
    leader: "林 领队",
    note: "适合第一次参加山水会活动的会员。"
  },
  {
    title: "奥多摩溪谷避暑行",
    date: "2026-08-02",
    difficulty: "中级",
    seats: "剩余 5 席",
    status: "开放中",
    route: "古里站 - 大塚山 - 御岳溪谷",
    duration: "约 6 小时",
    leader: "陈 领队",
    note: "夏季路线，请准备防晒、补水和雨具。"
  },
  {
    title: "丹泽主脊训练会",
    date: "2026-09-06",
    difficulty: "进阶",
    seats: "候补受付",
    status: "候补",
    route: "大仓 - 塔之岳 - 丹泽山往返",
    duration: "约 8 小时",
    leader: "周 领队",
    note: "需要近期中级以上活动经验。"
  }
];

const historyEvents = [
  {
    title: "筑波山新年登高",
    date: "2026-01-18",
    difficulty: "初级",
    summary: "晴天低温，完成御幸原路线，参加 18 人。"
  },
  {
    title: "镰仓天园绿道",
    date: "2026-03-22",
    difficulty: "初级",
    summary: "春季轻装路线，重点练习队列节奏和分岔确认。"
  },
  {
    title: "云取山一泊二日",
    date: "2026-05-16",
    difficulty: "进阶",
    summary: "完成山小屋住宿路线，复盘了长距离补给计划。"
  },
  {
    title: "富士山周边适应训练",
    date: "2025-09-14",
    difficulty: "中级",
    summary: "以海拔适应和装备检查为主，天气转阴后提前下撤。"
  },
  {
    title: "秩父溪谷纳凉会",
    date: "2025-07-27",
    difficulty: "中级",
    summary: "溪谷路线湿滑，活动后更新了雨季装备清单。"
  }
];

const upcomingContainer = document.querySelector("#upcomingEvents");
const historyList = document.querySelector("#historyList");
const searchInput = document.querySelector("#historySearch");
const difficultyFilter = document.querySelector("#difficultyFilter");
const dialog = document.querySelector("#signupDialog");
const dialogTitle = document.querySelector("#dialogTitle");
const selectedEvent = document.querySelector("#selectedEvent");
const signupForm = document.querySelector("#signupForm");
const toast = document.querySelector("#toast");

function formatDate(value) {
  return new Intl.DateTimeFormat("zh-CN", {
    month: "long",
    day: "numeric",
    weekday: "short"
  }).format(new Date(`${value}T09:00:00`));
}

function renderUpcomingEvents() {
  upcomingContainer.innerHTML = upcomingEvents
    .map((event) => {
      const statusClass = event.status === "候补" ? "pill warn" : "pill";
      return `
        <article class="event-card">
          <header>
            <div class="meta-row">
              <span class="pill">${formatDate(event.date)}</span>
              <span class="pill">${event.difficulty}</span>
              <span class="${statusClass}">${event.status}</span>
            </div>
            <h3>${event.title}</h3>
            <p>${event.note}</p>
          </header>
          <div>
            <div class="event-detail">
              <div><span>路线</span>：${event.route}</div>
              <div><span>预计</span>：${event.duration}</div>
              <div><span>领队</span>：${event.leader}</div>
              <div><span>席位</span>：${event.seats}</div>
            </div>
            <button class="button primary" data-signup="${event.title}">报名参加</button>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderHistory() {
  const keyword = searchInput.value.trim().toLowerCase();
  const difficulty = difficultyFilter.value;
  const filtered = historyEvents.filter((event) => {
    const target = `${event.title} ${event.summary} ${event.difficulty}`.toLowerCase();
    const matchesKeyword = !keyword || target.includes(keyword);
    const matchesDifficulty = difficulty === "all" || event.difficulty === difficulty;
    return matchesKeyword && matchesDifficulty;
  });

  historyList.innerHTML =
    filtered.length === 0
      ? `<p class="history-item">没有找到匹配的历史活动。</p>`
      : filtered
          .map(
            (event) => `
              <article class="history-item">
                <div class="history-date">${event.date}</div>
                <div>
                  <strong>${event.title}</strong>
                  <p>${event.summary}</p>
                </div>
                <span class="pill">${event.difficulty}</span>
              </article>
            `
          )
          .join("");
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  window.setTimeout(() => toast.classList.remove("show"), 3600);
}

upcomingContainer.addEventListener("click", (event) => {
  const button = event.target.closest("[data-signup]");
  if (!button) return;
  selectedEvent.value = button.dataset.signup;
  dialogTitle.textContent = `${button.dataset.signup} 报名`;
  dialog.showModal();
});

signupForm.addEventListener("submit", (event) => {
  const submitter = event.submitter;
  if (submitter?.value === "cancel") return;
  event.preventDefault();
  const name = document.querySelector("#memberName").value.trim();
  const eventName = selectedEvent.value;
  signupForm.reset();
  dialog.close();
  showToast(`${name}，已收到你对「${eventName}」的报名意向。`);
});

searchInput.addEventListener("input", renderHistory);
difficultyFilter.addEventListener("change", renderHistory);

renderUpcomingEvents();
renderHistory();
