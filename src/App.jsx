import React, { useEffect, useMemo, useState } from "react";

const GAS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwn-8lbhAKEBL6Gc8sdbTjJ5ZjxIDy0uGKVEQ7CTYxfgsrF60KGkyE6thApcVR-pJ1I/exec";

const STORAGE_KEYS = {
  currentJudge: "ksh_eval_current_judge_v1",
  lastJudge: "ksh_eval_last_judge_v1",
  draftPrefix: "ksh_eval_draft_v1_",
  backupScores: "ksh_eval_backup_scores_v1",
};

const JUDGES = [
  "李萬吉 董事長", "黃輝鐘 總經理", "林鈺芳 副總", "簡淑玉 經理", "唐全華 經理",
  "李美慧 經理", "賴玉玲 經理", "李良娉 副總", "廖明利 經理", "洪郁嵐 經理",
  "李思穎 經理", "張瀞予 經理", "呂錫寬 經理", "曾國融 經理", "張淑惠 經理",
];

const TEAMS = ["全部隊伍", "第一隊", "第二隊", "第三隊", "第四隊", "第五隊", "第六隊"];

const PROPOSALS = [
  { id: 1, team: "第一隊", unit: "國小幕僚", name: "張佩琪", isLeader: true, title: "教科書審查進度自動追蹤系統" },
  { id: 2, team: "第一隊", unit: "國小幕僚", name: "陳蕙仙", isLeader: false, title: "部門預算編列資料整理自動化" },
  { id: 3, team: "第一隊", unit: "國中幕僚", name: "李佳儒", isLeader: false, title: "學校版本表歷年資料彙整自動化流程建置" },
  { id: 4, team: "第一隊", unit: "國中幕僚", name: "陳美玲", isLeader: false, title: "SAP匯出數據自動化" },
  { id: 5, team: "第二隊", unit: "國小_教科書_國", name: "游琬琪", isLeader: false, title: "教育部辭典資料自動擷取系統" },
  { id: 6, team: "第二隊", unit: "國小_教科書_英", name: "李旻濃", isLeader: false, title: "英語考卷「錄音腳本 + 學生版」KUSE 技能自動產出" },
  { id: 7, team: "第二隊", unit: "國小_教科書_社", name: "王柔文", isLeader: false, title: "簡化發稿信的寄送流程" },
  { id: 8, team: "第二隊", unit: "國中_教科書_國", name: "王宇安", isLeader: false, title: "國中教學資源「建置、轉檔、歸檔」自動化流程" },
  { id: 9, team: "第二隊", unit: "國中_教科書_英", name: "林孟輝", isLeader: true, title: "編輯工作排程與進度管理自動化" },
  { id: 10, team: "第二隊", unit: "國中_教科書_社", name: "卓怡君", isLeader: false, title: "每日編務工作提醒" },
  { id: 11, team: "第三隊", unit: "國小_教科書_生藝", name: "董漢怡", isLeader: false, title: "簡易教案工單自動化" },
  { id: 12, team: "第三隊", unit: "國小_教科書_健綜", name: "張維庭", isLeader: false, title: "教材圖文自動查核與回填" },
  { id: 13, team: "第三隊", unit: "國小_教科書_閩客", name: "鄭旭原", isLeader: false, title: "排程提醒自動化" },
  { id: 14, team: "第三隊", unit: "國中_教科書_藝術", name: "林詩庭", isLeader: true, title: "國中藝術教材授權聯繫與進度追蹤自動化" },
  { id: 15, team: "第三隊", unit: "國中_教科書_健綜", name: "高潔伶", isLeader: false, title: "自動化版編模組" },
  { id: 16, team: "第四隊", unit: "國小_教科書_數", name: "顏柔安", isLeader: false, title: "產品修訂檢核與成品產出" },
  { id: 17, team: "第四隊", unit: "國小_教科書_自", name: "王曉圓", isLeader: false, title: "業務考卷工單自動化產出" },
  { id: 18, team: "第四隊", unit: "國中_教科書_數", name: "李介誠", isLeader: false, title: "國中數學試題入試題管理平台自動化" },
  { id: 19, team: "第四隊", unit: "國中_教科書_自", name: "陳佳臻", isLeader: true, title: "自動生成題庫格式" },
  { id: 20, team: "第四隊", unit: "國中_教科書_科", name: "賴曉琪", isLeader: false, title: "產品QRCODE 自動清單與和核對" },
  { id: 21, team: "第五隊", unit: "國小_輔材考試_國", name: "李禾鈺", isLeader: false, title: "KUSE輔助教材整稿與 Word 自動套版流程" },
  { id: 22, team: "第五隊", unit: "國小_輔材考試_數", name: "吳浚宇", isLeader: false, title: "出版品 QC 系統" },
  { id: 23, team: "第五隊", unit: "國中_輔材考試_文科", name: "紀惠琴", isLeader: false, title: "發稿資料自動批次產出" },
  { id: 24, team: "第五隊", unit: "國中_輔材考試_文科", name: "李嘉欣", isLeader: false, title: "課本單字表轉換" },
  { id: 25, team: "第五隊", unit: "國中_輔材考試_理科", name: "翁冠華", isLeader: true, title: "試題本組卷" },
  { id: 26, team: "第五隊", unit: "國中_輔材考試_理科", name: "趙書座", isLeader: false, title: "isbn批次線上申請作業" },
  { id: 27, team: "第六隊", unit: "國小_美編二組", name: "彭琦如", isLeader: false, title: "依據不同單位需求的pdf轉檔，轉檔後依據頁碼順序合併為一本書。" },
  { id: 28, team: "第六隊", unit: "國小_美編二組", name: "游易儒", isLeader: false, title: "自動計算書背厚度" },
  { id: 29, team: "第六隊", unit: "國小_美編三組", name: "陳彥穎", isLeader: false, title: "國小全產品的字體清冊整理" },
  { id: 30, team: "第六隊", unit: "國中_美編一組", name: "李政穎", isLeader: false, title: "條碼/isbn批次製作及後續運用" },
  { id: 31, team: "第六隊", unit: "國中_美編二組", name: "陳光震", isLeader: true, title: "需求單位直接執行取得想要的檔案格式" },
  { id: 32, team: "第六隊", unit: "國中_美編三組", name: "黃玉鈴", isLeader: false, title: "教材轉檔檔名批次更名工具" },
  { id: 33, team: "第六隊", unit: "國中_美編四組", name: "林品君", isLeader: false, title: "備課用書學習單 PDF 批次輸出、學用版自動產生" },
];

const isAdminRoute = () =>
  typeof window !== "undefined" &&
  (window.location.hash === "#admin" || new URLSearchParams(window.location.search).get("admin") === "1");

const readDraft = (j) => {
  if (!j) return {};
  try { return JSON.parse(localStorage.getItem(`${STORAGE_KEYS.draftPrefix}${j}`) || "{}"); } catch { return {}; }
};
const writeDraft = (j, d) => {
  if (!j) return;
  try { localStorage.setItem(`${STORAGE_KEYS.draftPrefix}${j}`, JSON.stringify(d)); } catch {}
};
const readBackupRows = () => {
  try { return JSON.parse(localStorage.getItem(STORAGE_KEYS.backupScores) || "[]"); } catch { return []; }
};
const mergeBackupRows = (judge, payload, updatedAt) => {
  const map = new Map(readBackupRows().map((r) => [r.key, r]));
  payload.forEach((item) => map.set(`${judge}_${item.proposalId}`, { key: `${judge}_${item.proposalId}`, judge, ...item, updatedAt }));
  const next = Array.from(map.values());
  localStorage.setItem(STORAGE_KEYS.backupScores, JSON.stringify(next));
  return next;
};

async function fetchAllScoresFromSheet() {
  const res = await fetch(GAS_WEB_APP_URL, { method: "GET", redirect: "follow" });
  if (!res.ok) throw new Error(`讀取失敗 (HTTP ${res.status})`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "讀取試算表失敗");
  return Array.isArray(json.data) ? json.data : [];
}

async function submitScoresToSheet(judgeName, scoreMap) {
  const scores = PROPOSALS.filter((p) => scoreMap[p.id] !== undefined && scoreMap[p.id] !== "").map((p) => ({
    proposalId: p.id, team: p.team, score: Number(scoreMap[p.id]),
  }));
  if (!scores.length) throw new Error("目前沒有任何已輸入的分數可送出");
  const res = await fetch(GAS_WEB_APP_URL, {
    method: "POST", redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({ judge: judgeName, scores }),
  });
  if (!res.ok) throw new Error(`送出失敗 (HTTP ${res.status})`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "寫入試算表失敗");
  const updatedAt = json.updatedAt || new Date().toISOString();
  mergeBackupRows(judgeName, scores, updatedAt);
  return { ...json, updatedAt };
}

function BrandLogo() {
  const [imgFailed, setImgFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}logo.png`;
  return (
    <div className="flex items-center gap-3 min-w-0">
      {!imgFailed ? (
        <img src={src} alt="康軒文教集團" onError={() => setImgFailed(true)} className="h-10 w-auto object-contain shrink-0" />
      ) : (
        <svg viewBox="0 0 48 48" className="h-10 w-10 shrink-0" aria-label="康軒文教集團">
          <polygon points="24,3 43,14 24,25 5,14" fill="#1e3a8a" />
          <polygon points="5,14 24,25 24,45 5,34" fill="#3730a3" />
          <polygon points="43,14 43,34 24,45 24,25" fill="#65a30d" />
        </svg>
      )}
      <div className="min-w-0">
        <div className="text-xs font-semibold text-lime-700">康軒文教集團</div>
        <h1 className="text-base sm:text-lg font-bold text-slate-900 truncate">編務一、二處流程自動化專案</h1>
      </div>
    </div>
  );
}

function AdminDashboard() {
  const [rows, setRows] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState("全部隊伍");
  const [sortBy, setSortBy] = useState("avg");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");

  const loadRows = async () => {
    setLoading(true); setErrorMsg("");
    try {
      const data = await fetchAllScoresFromSheet();
      setRows(data);
      localStorage.setItem(STORAGE_KEYS.backupScores, JSON.stringify(data));
    } catch (err) {
      setRows(readBackupRows());
      setErrorMsg(`雲端讀取失敗（改顯示本機備份）：${err.message}`);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadRows(); }, []);

  const summary = useMemo(() => {
    const latest = new Map();
    rows.forEach((r) => { if (r.key) latest.set(r.key, r); });
    const stats = PROPOSALS.map((p) => {
      const matched = Array.from(latest.values()).filter((r) => Number(r.proposalId) === p.id && !Number.isNaN(Number(r.score)));
      const total = matched.reduce((a, r) => a + Number(r.score), 0);
      return { ...p, count: matched.length, total, avg: matched.length ? total / matched.length : 0 };
    });
    const ranked = [...stats].sort((a, b) => (sortBy === "total" ? b.total - a.total || b.avg - a.avg : b.avg - a.avg || b.total - a.total));
    const judgeProgress = JUDGES.map((judge) => {
      const items = Array.from(latest.values()).filter((r) => r.judge === judge);
      return { judge, count: items.length, lastUpdated: items.map((r) => r.updatedAt).filter(Boolean).sort().pop() || "尚未送出" };
    });
    return { stats, ranked, judgeProgress };
  }, [rows, sortBy]);

  const filteredStats = useMemo(() => {
    const base = selectedTeam === "全部隊伍" ? summary.stats : summary.stats.filter((i) => i.team === selectedTeam);
    return [...base].sort((a, b) => (sortBy === "id" ? a.id - b.id : sortBy === "total" ? b.total - a.total : b.avg - a.avg));
  }, [summary.stats, selectedTeam, sortBy]);

  const exportCsv = () => {
    const header = ["提案編號", "隊伍", "單位", "提案人", "主題", "已評人數", "總分", "平均分"];
    const lines = summary.stats.map((s) => [s.id, s.team, s.unit, s.name, s.title, s.count, s.total, s.avg.toFixed(2)].map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","));
    const blob = new Blob(["\uFEFF" + [header.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "編務一二處流程自動化專案_評分統計.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const medals = ["金牌", "銀牌", "銅牌"];
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-3">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-3">
          <BrandLogo />
          <div className="flex items-center gap-2">
            <button type="button" onClick={loadRows} className="min-h-[44px] px-4 rounded-lg bg-blue-900 text-white text-sm font-semibold">{loading ? "更新中..." : "重新整理"}</button>
            <button type="button" onClick={exportCsv} className="min-h-[44px] px-4 rounded-lg bg-lime-600 text-white text-sm font-semibold">匯出 CSV</button>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {errorMsg && <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-sm text-amber-900">{errorMsg}</div>}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summary.ranked.slice(0, 3).map((item, idx) => (
            <div key={item.id} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="text-xs font-bold text-indigo-800">第 {idx + 1} 名・{medals[idx]}</div>
              <div className="mt-1 text-lg font-bold">#{item.id} {item.name}（{item.team}）</div>
              <div className="mt-1 text-sm text-slate-600">{item.title}</div>
              <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-500">已評 {item.count} 人</span>
                <span className="text-2xl font-extrabold text-blue-900">{item.avg.toFixed(2)} 分</span>
              </div>
            </div>
          ))}
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {TEAMS.map((team) => (
                <button key={team} type="button" onClick={() => setSelectedTeam(team)} className={`min-h-[40px] px-3 rounded-lg text-sm font-semibold ${selectedTeam === team ? "bg-blue-900 text-white" : "bg-slate-100 text-slate-700"}`}>{team}</button>
              ))}
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="min-h-[40px] rounded-lg border border-slate-300 px-3 bg-white text-sm">
              <option value="avg">平均分高到低</option>
              <option value="total">總分高到低</option>
              <option value="id">提案編號</option>
            </select>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="border-b border-slate-200 text-slate-500">
                  <th className="py-2.5 px-2">編號</th><th className="py-2.5 px-2">隊伍</th><th className="py-2.5 px-2">單位 / 提案人</th>
                  <th className="py-2.5 px-2">主題</th><th className="py-2.5 px-2 text-right">人數</th><th className="py-2.5 px-2 text-right">總分</th><th className="py-2.5 px-2 text-right">平均</th>
                </tr>
              </thead>
              <tbody>
                {filteredStats.map((row) => (
                  <tr key={row.id} className="border-b border-slate-100">
                    <td className="py-2.5 px-2 font-semibold">#{row.id}</td>
                    <td className="py-2.5 px-2 whitespace-nowrap">{row.team}</td>
                    <td className="py-2.5 px-2">{row.unit} / {row.name}</td>
                    <td className="py-2.5 px-2">{row.title}</td>
                    <td className="py-2.5 px-2 text-right">{row.count}</td>
                    <td className="py-2.5 px-2 text-right">{row.total}</td>
                    <td className="py-2.5 px-2 text-right font-bold text-blue-900">{row.avg.toFixed(2)}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 p-4">
          <h2 className="text-base font-bold mb-3">15 位評分長官繳交進度</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {summary.judgeProgress.map((jp) => (
              <div key={jp.judge} className="rounded-xl border border-slate-200 p-3 flex items-center justify-between">
                <div><div className="font-semibold">{jp.judge}</div><div className="text-xs text-slate-500">{jp.lastUpdated}</div></div>
                <span className="text-sm font-bold text-lime-700">{jp.count} / 33</span>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}

function AdminGate() {
const [authed, setAuthed] = useState(() => sessionStorage.getItem("ksh_admin_ok") === "1");
const [pwd, setPwd] = useState("");
const [err, setErr] = useState("");
if (authed) return <AdminDashboard />;
const handleUnlock = (e) => {
e.preventDefault();
if (pwd === "Kn$hKn$h") {
  sessionStorage.setItem("ksh_admin_ok", "1");
  setAuthed(true);
  setErr("");
} else {
  setErr("密碼錯誤，請重新輸入");
}
};
return (
<div className="min-h-screen flex items-center justify-center bg-[#0b192c] px-4">
  <form onSubmit={handleUnlock} className="w-full max-w-sm rounded-2xl border border-slate-700 bg-[#13263f] p-6 shadow-xl space-y-4">
    <h1 className="text-xl font-bold text-white text-center">後台管理驗證</h1>
    <input
      type="password"
      value={pwd}
      onChange={(e) => setPwd(e.target.value)}
      placeholder="請輸入管理密碼"
      className="w-full rounded-lg border border-slate-600 bg-slate-900 px-3 py-2 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
      autoFocus
    />
    {err && <p className="text-sm text-rose-400">{err}</p>}
    <button type="submit" className="w-full rounded-lg bg-blue-600 hover:bg-blue-500 py-2 font-semibold text-white transition">
      解鎖後台
    </button>
  </form>
</div>
);
}
export default function App() {
  const [adminMode, setAdminMode] = useState(() => isAdminRoute());
  const [currentJudge, setCurrentJudge] = useState(() => (typeof window === "undefined" ? "" : localStorage.getItem(STORAGE_KEYS.currentJudge) || ""));
  const [selectedJudge, setSelectedJudge] = useState(() => (typeof window === "undefined" ? JUDGES[0] : localStorage.getItem(STORAGE_KEYS.currentJudge) || localStorage.getItem(STORAGE_KEYS.lastJudge) || JUDGES[0]));
  const [scores, setScores] = useState(() => readDraft(typeof window === "undefined" ? "" : localStorage.getItem(STORAGE_KEYS.currentJudge) || ""));
  const [selectedTeam, setSelectedTeam] = useState("全部隊伍");
  const [syncState, setSyncState] = useState("已連線 Google Sheets");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const onHashChange = () => setAdminMode(isAdminRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const visibleProposals = useMemo(() => (selectedTeam === "全部隊伍" ? PROPOSALS : PROPOSALS.filter((p) => p.team === selectedTeam)), [selectedTeam]);
  const progressSummary = useMemo(() => {
    const vals = Object.values(scores).filter((v) => v !== "" && v !== undefined);
    const total = vals.reduce((a, v) => a + Number(v), 0);
    return { count: vals.length, avg: vals.length ? (total / vals.length).toFixed(1) : "0.0" };
  }, [scores]);
  const teamCounts = useMemo(() => {
    const map = {};
    TEAMS.slice(1).forEach((team) => {
      const list = PROPOSALS.filter((p) => p.team === team);
      const done = list.filter((p) => scores[p.id] !== undefined && scores[p.id] !== "").length;
      map[team] = `${done}/${list.length}`;
    });
    return map;
  }, [scores]);

  if (adminMode) return <AdminGate />;

  const handleEnter = () => {
    localStorage.setItem(STORAGE_KEYS.currentJudge, selectedJudge);
    localStorage.setItem(STORAGE_KEYS.lastJudge, selectedJudge);
    setCurrentJudge(selectedJudge); setScores(readDraft(selectedJudge)); setFeedback("");
  };
  const handleLogout = () => {
    localStorage.removeItem(STORAGE_KEYS.currentJudge);
    setSelectedJudge(currentJudge || JUDGES[0]); setCurrentJudge(""); setFeedback("");
  };
  const handleScoreChange = (proposalId, rawValue) => {
    if (rawValue === "") {
      setScores((prev) => { const next = { ...prev }; delete next[proposalId]; writeDraft(currentJudge, next); return next; });
      return;
    }
    const clamped = Math.max(0, Math.min(100, Number(rawValue)));
    if (Number.isNaN(clamped)) return;
    setScores((prev) => { const next = { ...prev, [proposalId]: clamped }; writeDraft(currentJudge, next); return next; });
    setSyncState("暫存於本機");
  };
  const handleSubmit = async () => {
    setSubmitting(true); setFeedback(""); setSyncState("同步中...");
    try {
      const result = await submitScoresToSheet(currentJudge, scores);
      setSyncState("已連線 Google Sheets");
      setFeedback(`已送出 ${result.count} 筆分數（有則覆蓋、無則新增）。`);
    } catch (err) {
      setSyncState("暫存於本機");
      setFeedback(`雲端送出失敗，已保留在本機備份：${err.message}`);
    } finally { setSubmitting(false); }
  };

  if (!currentJudge) {
    return (
      <div className="min-h-dvh bg-slate-50 flex flex-col">
        <header className="bg-white border-b border-slate-200 px-4 py-3"><div className="max-w-3xl mx-auto"><BrandLogo /></div></header>
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-5">
            <div><h2 className="text-xl font-bold">請選擇評分長官</h2><p className="text-sm text-slate-500 mt-1">登入後會自動記憶身分；重新整理可快速回到評分頁。</p></div>
            <select value={selectedJudge} onChange={(e) => setSelectedJudge(e.target.value)} className="w-full min-h-[48px] rounded-xl border border-slate-300 px-4 text-base bg-white">
              {JUDGES.map((j) => <option key={j} value={j}>{j}</option>)}
            </select>
            <button type="button" onClick={handleEnter} className="w-full min-h-[48px] rounded-xl bg-blue-900 text-white text-base font-bold">進入評分</button>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 pb-24">
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-4 py-3 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <BrandLogo />
            <div className="flex items-center gap-2 shrink-0">
              <span className="text-sm sm:text-base font-bold text-blue-900">{currentJudge}</span>
              <button type="button" onClick={handleLogout} className="min-h-[40px] px-3.5 rounded-lg border border-slate-300 text-sm font-semibold text-slate-700 bg-white">登出</button>
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm bg-slate-100 rounded-xl px-3.5 py-2">
            <div className="flex flex-wrap items-center gap-4">
              <span>已評：<strong>{progressSummary.count}</strong> / 33</span>
              <span>平均分：<strong>{progressSummary.avg}</strong></span>
              <span className="text-lime-700 font-semibold">{syncState}</span>
            </div>
            <button type="button" disabled={submitting} onClick={handleSubmit} className="min-h-[40px] px-4 rounded-lg bg-lime-600 text-white font-bold disabled:opacity-50">{submitting ? "送出中..." : "送出評分"}</button>
          </div>
          <div className="flex flex-wrap gap-2">
            {TEAMS.map((team) => (
              <button key={team} type="button" onClick={() => setSelectedTeam(team)} className={`min-h-[40px] px-3 rounded-lg text-xs sm:text-sm font-semibold ${selectedTeam === team ? "bg-blue-900 text-white" : "bg-slate-100 text-slate-700"}`}>
                {team === "全部隊伍" ? team : `${team} ${teamCounts[team]}`}
              </button>
            ))}
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-4 space-y-3">
        {feedback && <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-blue-900 font-medium">{feedback}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleProposals.map((p) => {
            const value = scores[p.id] ?? "";
            return (
              <section key={p.id} className="rounded-2xl bg-white border border-slate-200 p-4 shadow-sm space-y-3">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="px-2 py-0.5 rounded-md bg-blue-900 text-white text-xs font-bold">#{p.id}</span>
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 text-xs font-semibold">{p.team}</span>
                    <span className="text-xs text-slate-500">{p.unit}</span>
                  </div>
                  <div className="text-sm font-bold shrink-0">{p.name}{p.isLeader && <span className="ml-1 px-1.5 py-0.5 rounded bg-lime-100 text-lime-800 text-[11px]">隊長</span>}</div>
                </div>
                <div className="text-sm sm:text-base font-medium text-slate-800">{p.title}</div>
                <div className="flex items-center gap-3 pt-1">
                  <input type="range" min={0} max={100} value={value === "" ? 0 : value} onChange={(e) => handleScoreChange(p.id, e.target.value)} className="flex-1 h-8 accent-blue-900 cursor-pointer" />
                  <input type="number" min={0} max={100} value={value} placeholder="0-100" onChange={(e) => handleScoreChange(p.id, e.target.value)} className="w-20 min-h-[44px] rounded-xl border border-slate-300 text-center text-base font-bold text-blue-900" />
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}

