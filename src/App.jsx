import React, { useEffect, useMemo, useState } from "react";

const GAS_WEB_APP_URL =
  "https://script.google.com/macros/s/AKfycbwn-8lbhAKEBL6Gc8sdbTjJ5ZjxIDy0uGKVEQ7CTYxfgsrF60KGkyE6thApcVR-pJ1I/exec";

const STORAGE_KEYS = {
  currentJudge: "ksh_eval_current_judge_v1",
  lastJudge: "ksh_eval_last_judge_v1",
  draftPrefix: "ksh_eval_draft_v1_",
  backupScores: "ksh_eval_backup_scores_v1",
  mvpSelection: "ksh_eval_mvp_ids_v1",
};

const JUDGES = [
  "董事長 李萬吉",
  "總經理 黃輝鐘",
  "編一處副總 林鈺芳",
  "編一處編輯一部經理 簡淑玉",
  "編一處編輯二部經理 唐全華",
  "編一處編輯三部經理 李美慧",
  "編一處美編一部經理 賴玉玲",
  "編二處副總 李良娉",
  "編二處編輯四部經理 廖明利",
  "編二處編輯五部經理 洪郁嵐",
  "編二處編輯六部經理 李思穎",
  "編二處編輯七部經理 張瀞予",
  "編二處編輯八部經理 呂錫寬",
  "編二處編輯九部經理 曾國融",
  "編二處美編二部經理 張淑惠",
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

function parseJudgeLabel(label) {
  const parts = String(label || "").trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) {
    return {
      roleTitle: parts.slice(0, -1).join(""),
      name: parts[parts.length - 1],
    };
  }
  return { roleTitle: "", name: label || "" };
}

function buildScoreKey(judgeLabel, team, nomineeName) {
  const { name, roleTitle } = parseJudgeLabel(judgeLabel);
  const rolePart = roleTitle || "未填職位";
  const teamPart = team || "未填隊伍";
  return `${name}_${rolePart}_${teamPart}_${nomineeName}`;
}

function normalizeSheetRow(r) {
  return {
    key: r.key || r["評分鍵值"] || "",
    judge: r.judge || r["評分人"] || "",
    roleTitle: r.roleTitle || r["職位"] || "",
    proposalId: r.proposalId ?? r["提案編號"],
    nomineeName: r.nomineeName || r["被評分者姓名"] || "",
    team: r.team || r["隊伍"] || "",
    score: r.score ?? r["分數"],
    updatedAt: r.updatedAt || r["更新時間"] || "",
  };
}

const mergeBackupRows = (judgeLabel, payload, updatedAt) => {
  const { name: judgeName, roleTitle } = parseJudgeLabel(judgeLabel);
  const map = new Map(readBackupRows().map((r) => [r.key, r]));
  payload.forEach((item) => {
    const key = buildScoreKey(judgeLabel, item.team, item.nomineeName);
    map.set(key, { key, judge: judgeName, roleTitle, ...item, updatedAt });
  });
  const next = Array.from(map.values());
  localStorage.setItem(STORAGE_KEYS.backupScores, JSON.stringify(next));
  return next;
};

async function fetchAllScoresFromSheet() {
  const res = await fetch(GAS_WEB_APP_URL, { method: "GET", redirect: "follow" });
  if (!res.ok) throw new Error(`讀取失敗 (HTTP ${res.status})`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "讀取試算表失敗");
  return Array.isArray(json.data) ? json.data.map(normalizeSheetRow) : [];
}

async function submitScoresToSheet(judgeLabel, scoreMap) {
  const { name: judgeName, roleTitle } = parseJudgeLabel(judgeLabel);
  const scores = PROPOSALS
    .filter((p) => scoreMap[p.id] !== undefined && scoreMap[p.id] !== "")
    .map((p) => ({
      key: buildScoreKey(judgeLabel, p.team, p.name),
      proposalId: p.id,
      nomineeName: p.name,
      team: p.team,
      score: Number(scoreMap[p.id]),
    }));
  if (!scores.length) throw new Error("目前沒有任何已輸入的分數可送出");
  const res = await fetch(GAS_WEB_APP_URL, {
    method: "POST", redirect: "follow",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      judge: judgeName,
      roleTitle,
      評分人: judgeName,
      職位: roleTitle,
      scores: scores.map((s) => ({
        ...s,
        評分鍵值: s.key,
        提案編號: s.proposalId,
        被評分者姓名: s.nomineeName,
        隊伍: s.team,
        分數: s.score,
      })),
    }),
  });
  if (!res.ok) throw new Error(`送出失敗 (HTTP ${res.status})`);
  const json = await res.json();
  if (!json.ok) throw new Error(json.error || "寫入試算表失敗");
  const updatedAt = json.updatedAt || new Date().toISOString();
  mergeBackupRows(judgeLabel, scores, updatedAt);
  return { ...json, updatedAt };
}

function BrandLogo() {
  const [imgFailed, setImgFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}logo.png`;

  return (
    <div className="flex items-center gap-2.5 min-w-0">
      {!imgFailed ? (
        <img
          src={src}
          alt="康軒文教"
          onError={() => setImgFailed(true)}
          className="h-8 w-auto object-contain shrink-0"
        />
      ) : null}
      <div className="min-w-0 leading-tight">
        <div className="text-sm sm:text-base font-extrabold text-[#005aa9] truncate">
          編務一二處流程自動化專案
        </div>
        <div className="text-[11px] text-slate-500 truncate">
          評分系統
        </div>
      </div>
    </div>
  );
}


function formatUnitShort(unit = "") {
  return String(unit || "").trim();
}

function splitJudgeDisplay(judgeLabel, roleTitle) {
  const parts = String(judgeLabel || "").trim().split(/\s+/).filter(Boolean);
  if (roleTitle) {
    const name = parts.length >= 2 ? parts[parts.length - 1] : (parts[0] || judgeLabel || "");
    return { name, role: String(roleTitle).trim() };
  }
  if (parts.length >= 2) {
    return { name: parts[parts.length - 1], role: parts.slice(0, -1).join("") };
  }
  return { name: judgeLabel || "", role: "" };
}

function AdminDashboard() {
  const [rows, setRows] = useState([]);
  const [selectedTeam, setSelectedTeam] = useState("全部隊伍");
  const [sortBy, setSortBy] = useState("id");
  const [loading, setLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState("");
  const [mvpIds, setMvpIds] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem(STORAGE_KEYS.mvpSelection) || "[]");
      return Array.isArray(saved) ? saved.map(Number) : [];
    } catch { return []; }
  });
  const [showMvpPicker, setShowMvpPicker] = useState(false);

  const loadRows = async () => {
    setLoading(true); setErrorMsg("");
    try {
      const data = await fetchAllScoresFromSheet();
      setRows(data);
      localStorage.setItem(STORAGE_KEYS.backupScores, JSON.stringify(data));
    } catch (err) {
      setRows(readBackupRows().map(normalizeSheetRow));
      setErrorMsg(`雲端讀取失敗（改顯示本機備份）：${err.message}`);
    } finally { setLoading(false); }
  };

  useEffect(() => { loadRows(); }, []);

  const summary = useMemo(() => {
    const latest = new Map();
    rows.map(normalizeSheetRow).forEach((r) => { if (r.key) latest.set(r.key, r); });
    const allRows = Array.from(latest.values());

    const stats = PROPOSALS.map((p) => {
      const matched = allRows.filter((r) => {
        const sameId = Number(r.proposalId) === p.id;
        const sameName = r.nomineeName && r.nomineeName === p.name;
        return (sameId || sameName) && !Number.isNaN(Number(r.score));
      });
      const total = matched.reduce((a, r) => a + Number(r.score), 0);
      return { ...p, count: matched.length, total, avg: matched.length ? total / matched.length : 0 };
    });
    const teamMap = new Map();
    stats.forEach((s) => {
      const teamName = s.team || "未分隊";
      if (!teamMap.has(teamName)) {
        teamMap.set(teamName, { team: teamName, members: [], count: 0, total: 0 });
      }
      const g = teamMap.get(teamName);
      if (s.name && !g.members.includes(s.name)) g.members.push(s.name);
      g.count += s.count;
      g.total += s.total;
    });
    const ranked = Array.from(teamMap.values())
      .map((g, idx) => ({
        id: idx + 1,
        team: g.team,
        memberNames: g.members.join("、"),
        memberCount: g.members.length,
        count: g.count,
        total: g.total,
        avg: g.count > 0 ? g.total / g.count : 0,
      }))
      .sort((a, b) => {
        const aHas = a.count > 0 ? 1 : 0;
        const bHas = b.count > 0 ? 1 : 0;
        if (bHas !== aHas) return bHas - aHas;
        return sortBy === "total"
          ? b.total - a.total || b.avg - a.avg
          : b.avg - a.avg || b.total - a.total;
      });
    const targetProposals = selectedTeam === "全部隊伍"
  ? PROPOSALS
  : PROPOSALS.filter((p) => p.team === selectedTeam);
const targetIds = new Set(targetProposals.map((p) => p.id));
const targetNames = new Set(targetProposals.map((p) => p.name));
const targetTotal = targetProposals.length;

const judgeProgress = JUDGES.map((judgeLabel) => {
  const { name: judgeName } = parseJudgeLabel(judgeLabel);
  const items = allRows.filter((r) => {
    const sameJudge = r.judge === judgeName || r.judge === judgeLabel;
    if (!sameJudge) return false;
    if (selectedTeam === "全部隊伍") return true;
    return targetIds.has(Number(r.proposalId)) || (r.nomineeName && targetNames.has(r.nomineeName));
  });
  const done = targetTotal > 0 && items.length >= targetTotal;
  return {
    judge: judgeLabel,
    count: items.length,
    total: targetTotal,
    done,
    lastUpdated: items.map((r) => r.updatedAt).filter(Boolean).sort().pop() || "尚未送出",
  };
});
    return { stats, ranked, judgeProgress };
  }, [rows, sortBy, selectedTeam]);

  const filteredStats = useMemo(() => {
    const base = selectedTeam === "全部隊伍" ? summary.stats : summary.stats.filter((i) => i.team === selectedTeam);
    return [...base].sort((a, b) => (sortBy === "id" ? a.id - b.id : sortBy === "total" ? b.total - a.total : b.avg - a.avg));
  }, [summary.stats, selectedTeam, sortBy]);

  const toggleMvpId = (id) => {
    setMvpIds((prev) => {
      const numId = Number(id);
      const next = prev.includes(numId) ? prev.filter((x) => x !== numId) : [...prev, numId];
      try { localStorage.setItem(STORAGE_KEYS.mvpSelection, JSON.stringify(next)); } catch {}
      return next;
    });
  };

  const exportCsv = () => {
    const header = ["提案編號", "隊伍", "單位", "被評分者姓名", "主題", "已評人數", "總分", "平均分"];
    const lines = summary.stats.map((s) => [s.id, s.team, s.unit, s.name, s.title, s.count, s.total, s.avg.toFixed(2)].map((v) => `"${String(v).replaceAll('"', '""')}"`).join(","));
    const blob = new Blob(["\uFEFF" + [header.join(","), ...lines].join("\n")], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "編務一二處流程自動化專案_評分統計.csv"; a.click();
    URL.revokeObjectURL(url);
  };

  const medals = ["金牌", "銀牌", "銅牌"];
  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-2.5">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-2">
          <BrandLogo />
          <div className="flex items-center gap-2 shrink-0">
            <button type="button" onClick={loadRows} className="min-h-[38px] px-3 rounded-lg bg-[#005aa9] text-white text-xs sm:text-sm font-semibold">{loading ? "更新中..." : "重新整理"}</button>
            <button type="button" onClick={exportCsv} className="min-h-[38px] px-3 rounded-lg bg-[#76b82a] text-white text-xs sm:text-sm font-semibold">匯出 CSV</button>
            <a href="#podium" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-[#ffe100] hover:bg-[#fff066] text-slate-950 transition">前三名公布頁</a>
            <button type="button" onClick={() => setShowMvpPicker((v) => !v)} className="min-h-[38px] px-3 rounded-lg bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs sm:text-sm font-semibold">挑選 MVP ({mvpIds.length})</button>
            <a href="#mvp" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold bg-lime-400 hover:bg-lime-300 text-slate-950 transition">個人 MVP 公布頁</a>
          </div>
        </div>
      </header>
      <main className="max-w-6xl mx-auto p-4 space-y-6">
        {errorMsg && <div className="rounded-xl bg-amber-50 border border-amber-300 px-4 py-3 text-sm text-amber-900">{errorMsg}</div>}
        {showMvpPicker && (
          <section className="rounded-2xl bg-white border-2 border-amber-400 p-4 space-y-3 shadow-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-base font-bold">選擇個人 MVP 得獎名單（已選 {mvpIds.length} 位）</h2>
                <p className="text-xs text-slate-500">勾選後會自動儲存，切到「個人 MVP 公布頁（#mvp）」即可逐一揭曉。</p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setMvpIds([]);
                    try { localStorage.setItem(STORAGE_KEYS.mvpSelection, "[]"); } catch {}
                  }}
                  className="px-3 py-1.5 rounded-lg bg-slate-100 hover:bg-slate-200 text-xs font-semibold"
                >
                  清除全部
                </button>
                <a href="#mvp" target="_blank" rel="noreferrer" className="px-3 py-1.5 rounded-lg bg-[#005aa9] text-white text-xs font-semibold">
                  開啟公布頁
                </a>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2 max-h-80 overflow-y-auto pr-1">
              {summary.stats.map((p) => {
                const checked = mvpIds.includes(p.id);
                return (
                  <label
                    key={p.id}
                    className={`flex items-start gap-2.5 rounded-xl border p-2.5 cursor-pointer transition ${checked ? "bg-amber-50 border-amber-500" : "bg-slate-50 border-slate-200 hover:bg-white"}`}
                  >
                    <input type="checkbox" checked={checked} onChange={() => toggleMvpId(p.id)} className="mt-1 accent-[#005aa9]" />
                    <div className="min-w-0 text-xs">
                      <div className="font-bold text-slate-900">#{p.id} {p.team}・{p.name}</div>
                      <div className="text-slate-600 truncate">{p.title}</div>
                    </div>
                  </label>
                );
              })}
            </div>
          </section>
        )}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {summary.ranked.slice(0, 3).map((item, idx) => (
            <div key={item.team} className="rounded-2xl bg-white border border-slate-200 p-5 shadow-sm">
              <div className="text-xs font-bold text-[#005aa9]">第 {idx + 1} 名・{medals[idx]}</div>
              <div className="mt-1 text-lg font-bold">{item.team}</div>
              <div className="mt-1 text-sm text-slate-600">{item.memberNames}</div>
              <div className="mt-4 flex items-baseline justify-between border-t border-slate-100 pt-3">
                <span className="text-xs text-slate-500">已評 {item.count} 筆</span>
                <span className="text-2xl font-extrabold text-[#005aa9]">{item.count > 0 ? `${item.avg.toFixed(2)} 分` : "—"}</span>
              </div>
            </div>
          ))}
        </section>
        <section className="rounded-2xl bg-white border border-slate-200 p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-1.5">
              {TEAMS.map((team) => (
                <button key={team} type="button" onClick={() => setSelectedTeam(team)} className={`min-h-[34px] px-2.5 rounded-lg text-xs sm:text-sm font-semibold ${selectedTeam === team ? "bg-[#005aa9] text-white" : "bg-slate-100 text-slate-700"}`}>{team}</button>
              ))}
            </div>
            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="min-h-[34px] rounded-lg border border-slate-300 px-2.5 bg-white text-sm">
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
                    <td className="py-2.5 px-2">{formatUnitShort(row.unit)} / {row.name}</td>
                    <td className="py-2.5 px-2">{row.title}</td>
                    <td className="py-2.5 px-2 text-right">{row.count}</td>
                    <td className="py-2.5 px-2 text-right">{row.total}</td>
                    <td className="py-2.5 px-2 text-right font-bold text-[#005aa9]">{row.avg.toFixed(2)}</td>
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
          <div
            key={jp.judge}
            className={`rounded-xl border p-3 flex items-center justify-between transition ${jp.done ? "bg-emerald-50 border-emerald-500 text-emerald-950" : "bg-white border-slate-200"}`}
          >
            <div>
              <div className="font-semibold">{jp.judge}</div>
              <div className="text-xs text-slate-500">{jp.lastUpdated}</div>
            </div>
            <span className={`text-sm font-bold ${jp.done ? "text-emerald-700" : "text-[#76b82a]"}`}>
              {jp.count} / {jp.total}
            </span>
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
        <button type="submit" className="w-full rounded-lg bg-[#005aa9] hover:bg-[#003f7a] py-2 font-semibold text-white transition">
          解鎖後台
        </button>
      </form>
    </div>
  );
}

function GoldMedalIcon() {
  return (
    <svg viewBox="0 0 48 48" className="w-10 h-10 shrink-0 drop-shadow-[0_0_12px_rgba(255,224,0,0.85)]" aria-label="第一名金牌">
      <defs>
        <linearGradient id="knshGoldRibbon" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#005aa9" />
        </linearGradient>
        <linearGradient id="knshGoldCoin" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fff799" />
          <stop offset="48%" stopColor="#ffe100" />
          <stop offset="100%" stopColor="#d49b00" />
        </linearGradient>
      </defs>
      <path d="M13 4h9l3 11h-7L13 4z" fill="url(#knshGoldRibbon)" />
      <path d="M35 4h-9l-3 11h7L35 4z" fill="url(#knshGoldRibbon)" />
      <circle cx="24" cy="30" r="14" fill="url(#knshGoldCoin)" stroke="#fff36b" strokeWidth="2" />
      <path d="M24 21.5l2.5 5.1 5.6.8-4.1 4 1 5.6-5-2.6-5 2.6 1-5.6-4.1-4 5.6-.8z" fill="#fffbe0" />
    </svg>
  );
}

function RevealBrandLogo() {
  const [imgFailed, setImgFailed] = useState(false);
  const src = `${import.meta.env.BASE_URL}logo.png`;
  if (imgFailed) return null;

  return (
    <div className="inline-flex items-center justify-center px-3 py-2 rounded-xl bg-white/95 border border-white/25 shadow-sm shrink-0">
      <img
        src={src}
        alt="康軒文教"
        onError={() => setImgFailed(true)}
        className="h-10 sm:h-12 w-auto object-contain"
      />
    </div>
  );
}

function PodiumRevealPage({ proposals = [], scoresByKey = {}, judges = [] }) {
  // 揭曉階段：0 = 準備中（神秘幕布）, 1 = 公布第3名, 2 = 公布第2名, 3 = 公布第1名
  const [stage, setStage] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const ranked = useMemo(() => {
    const safeProposals = Array.isArray(proposals) && proposals.length
      ? proposals
      : (typeof PROPOSALS !== "undefined" && Array.isArray(PROPOSALS) ? PROPOSALS : []);
    const rawScores = scoresByKey && typeof scoresByKey === "object" ? scoresByKey : {};

    const teamMap = new Map();
    for (const p of safeProposals) {
      const teamName = (p.team || "未分隊").trim();
      if (!teamMap.has(teamName)) {
        teamMap.set(teamName, { team: teamName, members: [] });
      }
      teamMap.get(teamName).members.push(p);
    }

    const teamRows = Array.from(teamMap.values()).map((group, idx) => {
      let teamSum = 0;
      let scoreCount = 0;
      const names = [];

      for (const p of group.members) {
        const personName = (p.name || p.nomineeName || "").trim();
        if (personName && !names.includes(personName)) names.push(personName);

        const directVal = rawScores[p.id] ?? rawScores[String(p.id)];
        if (typeof directVal === "number" || (typeof directVal === "string" && directVal !== "")) {
          const n = Number(directVal);
          if (!Number.isNaN(n) && n > 0) {
            teamSum += n;
            scoreCount += 1;
          }
        } else if (directVal && typeof directVal === "object") {
          for (const v of Object.values(directVal)) {
            const n = Number(v);
            if (!Number.isNaN(n) && n > 0) {
              teamSum += n;
              scoreCount += 1;
            }
          }
        } else {
          const suffix = `_${p.team}_${personName}`;
          for (const [k, v] of Object.entries(rawScores)) {
            if (k.endsWith(suffix) || k === String(p.id) || k.endsWith(`_${p.id}`)) {
              if (v && typeof v === "object") {
                for (const subV of Object.values(v)) {
                  const n = Number(subV);
                  if (!Number.isNaN(n) && n > 0) {
                    teamSum += n;
                    scoreCount += 1;
                  }
                }
              } else {
                const n = Number(v);
                if (!Number.isNaN(n) && n > 0) {
                  teamSum += n;
                  scoreCount += 1;
                }
              }
            }
          }
        }
      }

      const avg = scoreCount > 0 ? teamSum / scoreCount : 0;
      return {
        id: idx + 1,
        team: group.team,
        memberNames: names.join("、"),
        memberCount: group.members.length,
        count: scoreCount,
        sum: teamSum,
        avg,
      };
    });

    // 有分數的隊伍優先排名；完全沒填寫的排最後
    return teamRows
      .sort((a, b) => {
        const aHas = a.count > 0 ? 1 : 0;
        const bHas = b.count > 0 ? 1 : 0;
        if (bHas !== aHas) return bHas - aHas;
        return (b.avg - a.avg) || (b.sum - a.sum) || a.team.localeCompare(b.team, "zh-Hant");
      })
      .slice(0, 3);
  }, [proposals, scoresByKey, judges]);

  const targetRank = stage === 0 ? 3 : stage === 1 ? 2 : stage === 2 ? 1 : 0;
  const nextLabel =
    stage === 0 ? "公布第三名" :
    stage === 1 ? "公布第二名" :
    stage === 2 ? "公布第一名" : "重新播放揭曉";

  const handleRevealNext = () => {
    setStage((prev) => {
      const next = Math.min(3, prev + 1);
      if (next > 0) setBurstKey((k) => k + 1);
      return next;
    });
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        if (stage < 3) {
          e.preventDefault();
          handleRevealNext();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [stage]);

  const slots = [
    { rank: 2, label: "第二名", revealed: stage >= 2, orderClass: "order-2 md:order-1 md:mt-10", medal: "🥈" },
    { rank: 1, label: "第一名", revealed: stage >= 3, orderClass: "order-1 md:order-2 md:-mt-4", medal: "🥇" },
    { rank: 3, label: "第三名", revealed: stage >= 1, orderClass: "order-3 md:order-3 md:mt-16", medal: "🥉" },
  ];

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#17325c_0%,#091326_65%,#050914_100%)] text-white px-4 py-8 relative overflow-hidden">
      {burstKey > 0 && (
        <div key={burstKey} className="knsh-confetti-layer pointer-events-none fixed inset-0 z-20" aria-hidden="true">
          {Array.from({ length: 28 }).map((_, i) => (
            <span
              key={i}
              className="knsh-confetti"
              style={{
                left: `${(i * 3.7) % 100}%`,
                animationDelay: `${(i % 7) * 0.06}s`,
                backgroundColor: ["#facc15", "#76b82a", "#38bdf8", "#f472b6", "#ffffff"][i % 5],
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-4">
            <RevealBrandLogo />
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-lime-300/90 font-semibold">Knsh-eval · 榮譽榜揭曉</p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wide mt-1">
                {stage === 0 ? "前三名即將揭曉……" : stage === 1 ? "第三名揭曉！" : stage === 2 ? "第二名揭曉！" : "冠軍誕生 · 第一名！"}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setStage(0)}
              className="px-3.5 py-2 rounded-lg text-sm font-semibold bg-slate-800 hover:bg-slate-700 border border-white/15 transition"
            >
              重設幕布
            </button>
          </div>
        </div>

        <div className="bg-white/5 border border-white/15 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="inline-block w-3 h-3 rounded-full bg-lime-400 animate-ping" />
            <span className="text-sm sm:text-base text-slate-200">
              {targetRank > 0
                ? `準備公布第 ${targetRank === 3 ? "三" : targetRank === 2 ? "二" : "一"} 名（按空白鍵或下方按鈕揭曉）`
                : "前三名已全數公布完成"}
            </span>
          </div>
          {stage < 3 ? (
            <button
              type="button"
              onClick={handleRevealNext}
              className="px-6 py-3 rounded-xl text-base font-bold bg-[#76b82a] hover:bg-[#86cc35] text-slate-950 shadow-[0_0_28px_rgba(118,184,42,0.55)] transition active:scale-95 cursor-pointer"
            >
              {nextLabel}
            </button>
          ) : (
            <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 text-lime-200 border border-white/15">
              已全數公布（可按「重設幕布」）
            </span>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-end">
          {slots.map((slot) => {
            const item = ranked[slot.rank - 1];
            const isChampion = slot.rank === 1;
            return (
              <div
                key={slot.rank}
                className={`${slot.orderClass} rounded-3xl p-6 border transition-all duration-700 ${
                  slot.revealed
                    ? isChampion
                      ? "bg-gradient-to-b from-[#ffe600]/35 via-[#ffd000]/20 to-slate-900/90 border-[#ffe600] shadow-[0_0_52px_rgba(255,224,0,0.65)] knsh-reveal-pop"
                      : "bg-slate-900/85 border-lime-400/70 shadow-[0_0_26px_rgba(118,184,42,0.22)] knsh-reveal-pop"
                    : "bg-slate-900/60 border-white/15 knsh-mystery-pulse"
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="text-3xl">{slot.revealed ? (slot.rank === 1 ? <GoldMedalIcon /> : slot.medal) : "❓"}</span>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-lime-200">
                    {slot.label}
                  </span>
                </div>

                {!slot.revealed ? (
                  <div className="py-10 text-center space-y-2">
                    <div className="text-4xl font-black tracking-[0.35em] text-white/70 animate-pulse">???</div>
                    <p className="text-xs text-slate-400">點擊上方「{nextLabel}」揭曉</p>
                  </div>
                ) : item ? (
                  <div className="space-y-3">
                    <div className="text-2xl font-extrabold text-white">{item.team}</div>
                    <div className="text-sm text-lime-200/95 leading-relaxed min-h-[2.5rem]">{item.memberNames}</div>
                    <div className="pt-3 border-t border-white/15 flex items-baseline justify-between">
                      <span className="text-xs text-slate-300">平均</span>
                      <span className="text-3xl font-black text-[#ffe600]">{item.count > 0 ? item.avg.toFixed(1) : "—"}</span>
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center text-slate-400 text-sm">尚無資料</div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

function MvpRevealPage({ proposals = [], selectedIds = [] }) {
  const [revealedCount, setRevealedCount] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const mvpList = useMemo(() => {
    const safeProposals = Array.isArray(proposals) ? proposals : [];
    const idSet = new Set((Array.isArray(selectedIds) ? selectedIds : []).map(Number));
    return safeProposals.filter((p) => idSet.has(Number(p.id)));
  }, [proposals, selectedIds]);

  const total = mvpList.length;
  const canRevealNext = revealedCount < total;

  const handleRevealNext = () => {
    if (!canRevealNext) return;
    setRevealedCount((c) => c + 1);
    setBurstKey((k) => k + 1);
  };

  useEffect(() => {
    const onKey = (e) => {
      if (e.code === "Space" || e.code === "Enter") {
        if (canRevealNext) {
          e.preventDefault();
          handleRevealNext();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [canRevealNext]);

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,#17325c_0%,#091326_65%,#050914_100%)] text-white px-4 py-8 relative overflow-hidden">
      {burstKey > 0 && (
        <div key={burstKey} className="knsh-confetti-layer pointer-events-none fixed inset-0 z-20" aria-hidden="true">
          {Array.from({ length: 24 }).map((_, i) => (
            <span
              key={i}
              className="knsh-confetti"
              style={{
                left: `${(i * 4.2) % 100}%`,
                animationDelay: `${(i % 7) * 0.06}s`,
                backgroundColor: ["#facc15", "#76b82a", "#38bdf8", "#f472b6", "#ffffff"][i % 5],
              }}
            />
          ))}
        </div>
      )}

      <div className="max-w-5xl mx-auto relative z-10">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-8">
          <div className="flex items-center gap-4">
            <RevealBrandLogo />
            <div>
              <p className="text-xs uppercase tracking-[0.25em] text-lime-300/90 font-semibold">Knsh-eval · 個人 MVP 榮譽榜</p>
              <h1 className="text-2xl sm:text-4xl font-extrabold tracking-wide mt-1">
                {total === 0 ? "尚未設定個人 MVP 名單" : revealedCount === 0 ? "個人 MVP 即將揭曉……" : `已公布 ${revealedCount} / ${total} 位 MVP`}
              </h1>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setRevealedCount(0)}
              className="px-3.5 py-2 rounded-lg text-sm font-semibold bg-slate-800 hover:bg-slate-700 border border-white/15 transition"
            >
              重設幕布
            </button>
          </div>
        </div>

        <div className="bg-white/5 border border-white/15 rounded-2xl p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur">
          <div className="flex items-center gap-3">
            <span className="inline-block w-3 h-3 rounded-full bg-lime-400 animate-ping" />
            <span className="text-sm sm:text-base text-slate-200">
              {total === 0
                ? "請先到後台（#admin）點擊「挑選 MVP」勾選得獎者。"
                : canRevealNext
                  ? `準備公布第 ${revealedCount + 1} 位 MVP（按空白鍵或下方按鈕揭曉）`
                  : "所有入選個人 MVP 已全數公布完成"}
            </span>
          </div>
          {total > 0 && (
            canRevealNext ? (
              <button
                type="button"
                onClick={handleRevealNext}
                className="px-6 py-3 rounded-xl text-base font-bold bg-[#76b82a] hover:bg-[#86cc35] text-slate-950 shadow-[0_0_28px_rgba(118,184,42,0.55)] transition active:scale-95 cursor-pointer"
              >
                公布下一位（{revealedCount + 1}/{total}）
              </button>
            ) : (
              <span className="px-4 py-2 rounded-xl text-sm font-semibold bg-white/10 text-lime-200 border border-white/15">
                已全數公布
              </span>
            )
          )}
        </div>

        {total === 0 ? (
          <div className="rounded-3xl bg-slate-900/70 border border-white/15 p-10 text-center text-slate-300">
            目前尚未勾選任何個人 MVP。
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {mvpList.map((item, idx) => {
              const revealed = idx < revealedCount;
              return (
                <div
                  key={item.id}
                  className={`rounded-3xl p-6 border transition-all duration-700 ${
                    revealed
                      ? "bg-gradient-to-b from-[#ffe600]/25 via-slate-900/90 to-slate-950 border-[#ffe600] shadow-[0_0_36px_rgba(255,224,0,0.35)] knsh-reveal-pop"
                      : "bg-slate-900/60 border-white/15 knsh-mystery-pulse"
                  }`}
                >
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-2xl">{revealed ? <GoldMedalIcon /> : "❓"}</span>
                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-white/10 text-lime-200">
                      MVP #{idx + 1}
                    </span>
                  </div>

                  {!revealed ? (
                    <div className="py-8 text-center space-y-2">
                      <div className="text-3xl font-black tracking-[0.3em] text-white/70 animate-pulse">???</div>
                      <p className="text-xs text-slate-400">點一下「公布下一位」揭曉</p>
                    </div>
                  ) : (
                    <div className="space-y-2">
                      <div className="text-xs font-bold text-lime-300 tracking-wider">{item.team}</div>
                      <div className="text-2xl font-extrabold text-white">{item.name}</div>
                      <div className="pt-2 border-t border-white/15 text-sm text-amber-100/95 leading-relaxed">
                        {item.title}
                      </div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}

function App() {
  const [adminMode, setAdminMode] = useState(() => isAdminRoute());
  const [currentJudge, setCurrentJudge] = useState(() => (typeof window === "undefined" ? "" : localStorage.getItem(STORAGE_KEYS.currentJudge) || ""));
  const [selectedJudge, setSelectedJudge] = useState(() => (typeof window === "undefined" ? JUDGES[0] : localStorage.getItem(STORAGE_KEYS.currentJudge) || localStorage.getItem(STORAGE_KEYS.lastJudge) || JUDGES[0]));
  const [scores, setScores] = useState(() => readDraft(typeof window === "undefined" ? "" : localStorage.getItem(STORAGE_KEYS.currentJudge) || ""));

  if (typeof window !== "undefined" && window.location.hash === "#podium") {
    return (
      <PodiumRevealPage
        proposals={Array.isArray(PROPOSALS) ? PROPOSALS : []}
        scoresByKey={(() => { try { const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.backupScores) || "[]"); if (Array.isArray(raw) && raw.length) { const map = {}; raw.map(normalizeSheetRow).forEach((r) => { if (r.key) map[r.key] = r.score; }); return map; } } catch {} return scores; })()}
        judges={Array.isArray(JUDGES) ? JUDGES : []}
      />
    );
  }
  if (typeof window !== "undefined" && window.location.hash === "#mvp") {
    let selectedIds = [];
    try {
      const raw = JSON.parse(localStorage.getItem(STORAGE_KEYS.mvpSelection) || "[]");
      if (Array.isArray(raw)) selectedIds = raw.map(Number);
    } catch {}
    return <MvpRevealPage proposals={Array.isArray(PROPOSALS) ? PROPOSALS : []} selectedIds={selectedIds} />;
  }
  const [selectedTeam, setSelectedTeam] = useState("全部隊伍");
  const [submitting, setSubmitting] = useState(false);
  const [feedback, setFeedback] = useState("");

  useEffect(() => {
    const onHashChange = () => setAdminMode(isAdminRoute());
    window.addEventListener("hashchange", onHashChange);
    return () => window.removeEventListener("hashchange", onHashChange);
  }, []);

  const visibleProposals = useMemo(() => (selectedTeam === "全部隊伍" ? PROPOSALS : PROPOSALS.filter((p) => p.team === selectedTeam)), [selectedTeam]);
  const progressSummary = useMemo(() => {
    const scope = selectedTeam === "全部隊伍" ? PROPOSALS : PROPOSALS.filter((p) => p.team === selectedTeam);
    const vals = scope
      .map((p) => scores[p.id])
      .filter((v) => v !== "" && v !== undefined && !Number.isNaN(Number(v)));
    const total = vals.reduce((a, v) => a + Number(v), 0);
    return {
      count: vals.length,
      totalCount: scope.length,
      avg: vals.length ? (total / vals.length).toFixed(1) : "0.0",
    };
  }, [scores, selectedTeam]);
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
  };
  const handleSubmit = async () => {
    setSubmitting(true); setFeedback("");
    try {
      const result = await submitScoresToSheet(currentJudge, scores);
      setFeedback(`已送出 ${result.count} 筆分數（有則覆蓋、無則新增）。`);
    } catch (err) {
      setFeedback(`雲端送出失敗：${err.message}`);
    } finally { setSubmitting(false); }
  };

  if (!currentJudge) {
    return (
      <div className="min-h-dvh bg-slate-50 flex flex-col">
        <header className="sticky top-0 z-40 bg-white border-b border-slate-200 px-4 py-3">
          <div className="max-w-3xl mx-auto"><BrandLogo /></div>
        </header>
        <main className="flex-1 flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-white border border-slate-200 p-6 shadow-sm space-y-5">
            <div><h2 className="text-xl font-bold">請選擇評分長官</h2><p className="text-sm text-slate-500 mt-1">登入後會自動記憶身分；重新整理可快速回到評分頁。</p></div>
            <select value={selectedJudge} onChange={(e) => setSelectedJudge(e.target.value)} className="w-full min-h-[48px] rounded-xl border border-slate-300 px-4 text-base bg-white">
              {JUDGES.map((j) => <option key={j} value={j}>{j}</option>)}
            </select>
            <button type="button" onClick={handleEnter} className="w-full min-h-[48px] rounded-xl bg-[#005aa9] text-white text-base font-bold">進入評分</button>
          </div>
        </main>
      </div>
    );
  }

  const { name: judgeName, roleTitle: judgeRole } = parseJudgeLabel(currentJudge);
  const subTeams = TEAMS.slice(1);

  return (
    <div className="min-h-dvh bg-slate-50 text-slate-900 pb-24">
      <header className="sticky top-0 z-40 bg-white border-b border-slate-200 shadow-sm">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 py-2 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="min-w-0">
              <BrandLogo />
            </div>
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <div className="text-right leading-tight max-w-[160px] sm:max-w-[260px]">
                <div className="text-xs sm:text-sm font-bold text-black whitespace-nowrap truncate">{judgeName}</div>
                {judgeRole && <div className="text-[10px] sm:text-xs font-medium text-slate-600 whitespace-nowrap truncate">{judgeRole}</div>}
              </div>
              <button
                type="button"
                disabled={submitting}
                onClick={handleSubmit}
                className="min-h-[34px] sm:min-h-[38px] px-2.5 sm:px-3.5 rounded-lg bg-[#76b82a] text-white text-xs sm:text-sm font-bold whitespace-nowrap disabled:opacity-50"
              >
                {submitting ? "送出中..." : "送出評分"}
              </button>
              <button
                type="button"
                onClick={handleLogout}
                className="knsh-logout-btn min-h-[34px] sm:min-h-[38px] px-2.5 sm:px-3.5 rounded-lg bg-[#8b1e24] hover:bg-[#6d1419] text-white text-xs sm:text-sm font-bold whitespace-nowrap"
              >
                登出
              </button>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 text-xs sm:text-sm bg-slate-100 rounded-xl px-3 py-1.5">
            <div className="flex items-center gap-3 sm:gap-4 whitespace-nowrap">
              <span>已評：<strong>{progressSummary.count}</strong> / {progressSummary.totalCount}</span>
              <span>平均分：<strong>{progressSummary.avg}</strong></span>
            </div>
            <button
              type="button"
              onClick={() => setSelectedTeam("全部隊伍")}
              className={`knsh-team-btn min-h-[30px] sm:min-h-[32px] px-3 sm:px-4 rounded-lg text-xs sm:text-sm font-bold whitespace-nowrap transition border ${
                selectedTeam === "全部隊伍"
                  ? "is-active bg-[#005aa9] text-white border-[#003f7a] ring-2 ring-[#76b82a]"
                  : "bg-white text-slate-900 border-slate-300 hover:bg-slate-50"
              }`}
            >
              全部隊伍
            </button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5">
            {subTeams.map((team) => {
              const active = selectedTeam === team;
              const list = PROPOSALS.filter((p) => p.team === team);
              const done = list.filter((p) => scores[p.id] !== undefined && scores[p.id] !== "").length;
              const complete = list.length > 0 && done === list.length;
              const inlineStyle = active
                ? { backgroundColor: "#005aa9", color: "#ffffff", border: "2px solid #003f7a" }
                : complete
                  ? { backgroundColor: "#e8f5d8", color: "#2f5e08", border: "2px solid #76b82a" }
                  : { backgroundColor: "#ffffff", color: "#0f2942", border: "1px solid #cbd5e1" };
              return (
                <button
                  key={team}
                  type="button"
                  onClick={() => setSelectedTeam(team)}
                  style={inlineStyle}
                  className="min-h-[30px] px-1.5 py-1 rounded-lg text-[11px] sm:text-xs font-semibold flex items-center justify-center whitespace-nowrap transition"
                >
                  {team} {done}/{list.length}
                </button>
              );
            })}
          </div>
        </div>
      </header>
      <main className="max-w-5xl mx-auto p-3 sm:p-4 space-y-3">
        {feedback && <div className="rounded-xl bg-blue-50 border border-blue-200 px-4 py-3 text-sm text-[#005aa9] font-medium">{feedback}</div>}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {visibleProposals.map((p) => {
            const value = scores[p.id] ?? "";
            const isScored = value !== "";
            return (
              <section
                key={p.id}
                className={`rounded-2xl p-4 shadow-sm space-y-3 ${
                  isScored ? "knsh-card-scored" : "knsh-card-unscored"
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="knsh-badge-id px-2 py-0.5 rounded-md text-xs font-bold">#{p.id}</span>
                    <span className="px-2 py-0.5 rounded-md bg-indigo-50 text-indigo-800 text-xs font-semibold">{p.team}</span>
                  </div>
                  <div className="text-sm font-bold shrink-0">{p.name}{p.isLeader && <span className="ml-1 px-1.5 py-0.5 rounded bg-lime-100 text-lime-800 text-[11px]">隊長</span>}</div>
                </div>
                <div className="text-sm sm:text-base font-medium text-slate-800">{p.title}</div>
                <div className="flex items-center gap-3 pt-1">
                  <input type="range" min={0} max={100} value={value === "" ? 0 : value} onChange={(e) => handleScoreChange(p.id, e.target.value)} className="flex-1 h-8 accent-[#005aa9] cursor-pointer" />
                  <input type="number" min={0} max={100} value={value} placeholder="0-100" onChange={(e) => handleScoreChange(p.id, e.target.value)} className="w-20 min-h-[44px] rounded-xl border border-slate-300 text-center text-base font-bold text-[#005aa9]" />
                </div>
              </section>
            );
          })}
        </div>
      </main>
    </div>
  );
}

export default App;
