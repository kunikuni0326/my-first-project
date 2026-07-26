const pptxgen = require("pptxgenjs");

const JP = "Meiryo";
const INK = "13241C";
const PINE = "27503C";
const SAGE = "5C8A6E";
const WASABI = "A3C459";
const SURF = "F1F4EC";
const WHITE = "FFFFFF";
const TEXT = "1B231E";
const MUTED = "6E7C72";

const W = 13.333;
const M = 0.62;
const CW = W - M * 2;

const pres = new pptxgen();
pres.layout = "LAYOUT_WIDE";
pres.author = "KAMOSU";
pres.title = "KAMOSU コミュニケーション設計書";

const sh = () => ({ type: "outer", color: "1B231E", blur: 10, offset: 2, angle: 90, opacity: 0.12 });

function slideTitle(s, num, title, kicker) {
  s.addText(String(num).padStart(2, "0"), {
    x: M, y: 0.34, w: 0.5, h: 0.34, fontFace: JP, fontSize: 12, bold: true,
    color: WASABI, align: "left", valign: "middle", margin: 0,
  });
  s.addText(kicker, {
    x: M + 0.52, y: 0.34, w: CW - 0.52, h: 0.34, fontFace: JP, fontSize: 11,
    color: MUTED, align: "left", valign: "middle", margin: 0, charSpacing: 1,
  });
  s.addText(title, {
    x: M, y: 0.7, w: CW, h: 0.62, fontFace: JP, fontSize: 30, bold: true,
    color: PINE, align: "left", valign: "middle", margin: 0,
  });
}

/* ---------------------------------------------------------- 1. Title */
{
  const s = pres.addSlide();
  s.background = { color: INK };
  s.addShape(pres.ShapeType.ellipse, {
    x: 10.1, y: -1.5, w: 5.2, h: 5.2, fill: { color: PINE, transparency: 45 }, line: { color: PINE, transparency: 100 },
  });
  s.addShape(pres.ShapeType.ellipse, {
    x: 11.4, y: 4.6, w: 3.0, h: 3.0, fill: { color: WASABI, transparency: 82 }, line: { color: WASABI, transparency: 100 },
  });

  s.addText("KAMOSU", {
    x: M, y: 1.45, w: 9.5, h: 0.5, fontFace: "Arial", fontSize: 15, bold: true,
    color: WASABI, charSpacing: 5, margin: 0, valign: "middle",
  });
  s.addText("コミュニケーション設計書", {
    x: M, y: 2.05, w: 10.5, h: 1.0, fontFace: JP, fontSize: 42, bold: true,
    color: WHITE, margin: 0, valign: "middle",
  });
  s.addText("本わさびの価値を設計し、その価値に応じて選ばれる市場をつくる", {
    x: M, y: 3.15, w: 10.2, h: 0.5, fontFace: JP, fontSize: 17, color: "C9D6C6", margin: 0, valign: "middle",
  });

  s.addShape(pres.ShapeType.roundRect, {
    x: M, y: 4.15, w: 6.9, h: 0.92, rectRadius: 0.08,
    fill: { color: PINE }, line: { color: SAGE, width: 0.75 },
  });
  s.addText(
    [
      { text: "事業開始前", options: { bold: true, color: WASABI } },
      { text: "  と  ", options: { color: "8FA394" } },
      { text: "事業開始後", options: { bold: true, color: WASABI } },
      { text: "  では、伝える相手も、伝える理由も変わる", options: { color: "E4EBE1" } },
    ],
    { x: M + 0.3, y: 4.15, w: 6.3, h: 0.92, fontFace: JP, fontSize: 13.5, margin: 0, valign: "middle" }
  );

  s.addText("事業構想書 v8（2026年7月25日）にもとづく ／ 発表時間 5分", {
    x: M, y: 6.35, w: 9.0, h: 0.4, fontFace: JP, fontSize: 11, color: "7E8F82", margin: 0, valign: "middle",
  });

  s.addNotes(
    "【0:00-0:20】KAMOSUのコミュニケーション設計をご説明します。結論を先に申し上げると、KAMOSUでは事業開始前と開始後で、伝える相手も、伝える理由もはっきり変わります。開始前は「一緒につくる仲間」を集めるため、開始後は「選んでもらう」ためです。この違いを軸に5分でお話しします。"
  );
}

/* ---------------------------------------------------------- 2. 事業内容 */
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  slideTitle(s, 1, "検討中の事業内容", "BUSINESS");

  s.addShape(pres.ShapeType.roundRect, {
    x: M, y: 1.48, w: CW, h: 0.78, rectRadius: 0.06, fill: { color: PINE }, line: { color: PINE },
  });
  s.addText("本わさびを「同じ商品」として比べさせない。価値の違いを設計し、可視化し、売る会社。", {
    x: M + 0.3, y: 1.48, w: CW - 0.6, h: 0.78, fontFace: JP, fontSize: 17, bold: true,
    color: WHITE, margin: 0, valign: "middle",
  });

  const cards = [
    { t: "Terroir", v: "Authenticity", d: "土地・水・生産者に根ざした真正性。増産せず、離農農家の事業を承継して残す。" },
    { t: "Premium", v: "Performance + Reliability", d: "狙った香味を、切らさずブレずに届ける。植物工場が中核を担う。" },
    { t: "Essential", v: "Adoption", d: "西洋わさびからの切替をつくる。競合はPremiumではなく代替品。" },
  ];
  const cw = (CW - 0.36 * 2) / 3;
  cards.forEach((c, i) => {
    const x = M + i * (cw + 0.36);
    s.addShape(pres.ShapeType.roundRect, {
      x, y: 2.55, w: cw, h: 2.05, rectRadius: 0.07, fill: { color: SURF }, line: { color: "DBE3D6", width: 1 }, shadow: sh(),
    });
    s.addShape(pres.ShapeType.ellipse, { x: x + 0.28, y: 2.82, w: 0.3, h: 0.3, fill: { color: WASABI }, line: { color: WASABI } });
    s.addText(c.t, {
      x: x + 0.7, y: 2.78, w: cw - 0.95, h: 0.38, fontFace: "Arial", fontSize: 18, bold: true, color: PINE, margin: 0, valign: "middle",
    });
    s.addText(c.v, {
      x: x + 0.28, y: 3.24, w: cw - 0.5, h: 0.3, fontFace: "Arial", fontSize: 11.5, bold: true, color: SAGE, margin: 0, valign: "middle",
    });
    s.addText(c.d, {
      x: x + 0.28, y: 3.6, w: cw - 0.56, h: 0.85, fontFace: JP, fontSize: 11.5, color: TEXT, margin: 0, valign: "top", lineSpacingMultiple: 1.25,
    });
  });

  s.addShape(pres.ShapeType.roundRect, {
    x: M, y: 4.92, w: CW, h: 1.42, rectRadius: 0.07, fill: { color: WHITE }, line: { color: PINE, width: 1.5 },
  });
  s.addShape(pres.ShapeType.ellipse, { x: M + 0.32, y: 5.32, w: 0.62, h: 0.62, fill: { color: PINE }, line: { color: PINE } });
  s.addText("KQS", { x: M + 0.32, y: 5.32, w: 0.62, h: 0.62, fontFace: "Arial", fontSize: 11, bold: true, color: WASABI, align: "center", valign: "middle", margin: 0 });
  s.addText("KAMOSU QUALITY STANDARD ― 市場の共通言語", {
    x: M + 1.12, y: 5.16, w: CW - 1.5, h: 0.42, fontFace: JP, fontSize: 15, bold: true, color: PINE, margin: 0, valign: "middle",
  });
  s.addText("香り・辛味・持続性・来歴・供給特性を測って示す。優劣をつける格付けではなく、目的に応じて選ぶための言葉。この言葉が市場に根づくかどうかが、事業の成否そのもの。", {
    x: M + 1.12, y: 5.56, w: CW - 1.6, h: 0.68, fontFace: JP, fontSize: 12, color: TEXT, margin: 0, valign: "top", lineSpacingMultiple: 1.2,
  });

  s.addNotes(
    "【0:20-1:05】検討している事業です。KAMOSUは本わさびを売る会社ではなく、本わさびの「価値の違い」を設計して売る会社です。Terroirは天然栽培の真正性、Premiumは狙った香味を安定して届ける性能、Essentialは西洋わさびからの切替。この3つは価格の上下ではなく、お客様が買う価値の違いです。／そして中核にあるのがKQS、品質の共通言語です。ここが重要で、KAMOSUの事業は結局「新しい言葉を市場に定着させる事業」です。だからコミュニケーションは販促ではなく、事業そのものになります。"
  );
}

/* ---------------------------------------------------------- 3. なぜコミュニケーションが中核か */
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  slideTitle(s, 2, "コミュニケーションが、事業の中身そのもの", "WHY");

  const colW = (CW - 0.9) / 2;
  const beforeSteps = ["天然栽培も植物工場も「本わさび」", "産地名・見た目・価格で比較", "同じ商品として価格競争", "天然の希少性・文化価値まで毀損"];
  const afterSteps = ["KQSで香味・来歴・供給を可視化", "3ラインとして目的別に提示", "顧客が「用途で」選ぶ", "価値に応じた価格と再投資が回る"];

  function column(x, label, tone, steps, note) {
    s.addShape(pres.ShapeType.roundRect, {
      x, y: 1.5, w: colW, h: 4.05, rectRadius: 0.07,
      fill: { color: tone === "dark" ? SURF : WHITE },
      line: { color: tone === "dark" ? "DBE3D6" : PINE, width: tone === "dark" ? 1 : 1.5 },
      shadow: sh(),
    });
    s.addText(label, {
      x: x + 0.32, y: 1.72, w: colW - 0.64, h: 0.4, fontFace: JP, fontSize: 15, bold: true,
      color: tone === "dark" ? MUTED : PINE, margin: 0, valign: "middle",
    });
    steps.forEach((t, i) => {
      const y = 2.28 + i * 0.75;
      s.addShape(pres.ShapeType.ellipse, {
        x: x + 0.32, y: y + 0.07, w: 0.26, h: 0.26,
        fill: { color: tone === "dark" ? "B9C4B4" : WASABI }, line: { color: tone === "dark" ? "B9C4B4" : WASABI },
      });
      s.addText(t, {
        x: x + 0.72, y, w: colW - 1.04, h: 0.42, fontFace: JP, fontSize: 12.5,
        color: tone === "dark" ? MUTED : TEXT, bold: tone !== "dark", margin: 0, valign: "middle",
      });
    });
    s.addText(note, {
      x: x + 0.32, y: 5.0, w: colW - 0.64, h: 0.4, fontFace: JP, fontSize: 11,
      color: tone === "dark" ? "8B9A8E" : SAGE, italic: true, margin: 0, valign: "middle",
    });
  }
  column(M, "いま起きていること", "dark", beforeSteps, "供給が増えるほど、この圧力は強まる");
  column(M + colW + 0.9, "KAMOSUがつくる状態", "light", afterSteps, "変えるのは供給量ではなく、比べられ方");

  s.addShape(pres.ShapeType.chevron, {
    x: M + colW + 0.14, y: 3.25, w: 0.62, h: 0.55, fill: { color: PINE }, line: { color: PINE },
  });

  s.addShape(pres.ShapeType.roundRect, { x: M, y: 5.82, w: CW, h: 0.78, rectRadius: 0.06, fill: { color: INK }, line: { color: INK } });
  s.addText("「比べられ方」を変えるとは、市場の頭の中を変えること。＝ これはコミュニケーションでしか達成できない。", {
    x: M + 0.3, y: 5.82, w: CW - 0.6, h: 0.78, fontFace: JP, fontSize: 14.5, bold: true, color: WHITE, margin: 0, valign: "middle",
  });

  s.addNotes(
    "【1:05-1:45】なぜコミュニケーションを重視するのか。左が今起きていることです。天然も工場も一括で「本わさび」と呼ばれ、産地名と価格で比べられる。供給が増えるほど価格が下がり、天然わさびの文化的価値まで巻き添えで安く見られます。／右がKAMOSUのつくりたい状態です。私たちが変えるのは供給量ではなく「比べられ方」です。／ただし比べられ方は、工場を建てても変わりません。市場の頭の中が変わって初めて変わる。つまりKAMOSUにとってコミュニケーションは販促ではなく、事業の中身そのものです。"
  );
}

/* ---------------------------------------------------------- 4. 設計方針 前後の違い */
{
  const s = pres.addSlide();
  s.background = { color: WHITE };
  slideTitle(s, 3, "設計方針 ― 前と後で、相手の「役割」が変わる", "PRINCIPLE");

  const colW = (CW - 0.7) / 2;
  const data = [
    {
      x: M, tag: "事業開始前", tagEn: "PHASE 0 - I ／ 商品を出す前",
      role: "相手は「共同制作者」",
      msg: "一緒に、選ぶための言葉をつくりませんか",
      goal: "目的：信用と参加者を集める",
      pts: ["売る商品がまだない。売り込めば嘘になる", "KQSに権威はない。使う人の参加そのものが正当性になる", "生産基盤（農家・工場）を先に確保する必要がある"],
      dark: true,
    },
    {
      x: M + colW + 0.7, tag: "事業開始後", tagEn: "PHASE II - III ／ 商品を出した後",
      role: "相手は「選択者」",
      msg: "これで、目的に合わせて選べます",
      goal: "目的：KQSを選択の基準として使ってもらう",
      pts: ["商品と実績で語れる。約束ではなく証拠を出す", "需要そのものを広げないと供給拡大が価格下落になる", "伝える範囲を国内から海外・最終消費者へ広げる"],
      dark: false,
    },
  ];

  data.forEach((d) => {
    s.addShape(pres.ShapeType.roundRect, {
      x: d.x, y: 1.5, w: colW, h: 5.05, rectRadius: 0.08,
      fill: { color: d.dark ? PINE : WHITE }, line: { color: d.dark ? PINE : "C7D3C2", width: 1.5 }, shadow: sh(),
    });
    s.addText(d.tag, {
      x: d.x + 0.34, y: 1.74, w: colW - 0.68, h: 0.42, fontFace: JP, fontSize: 19, bold: true,
      color: d.dark ? WASABI : PINE, margin: 0, valign: "middle",
    });
    s.addText(d.tagEn, {
      x: d.x + 0.34, y: 2.14, w: colW - 0.68, h: 0.3, fontFace: JP, fontSize: 10.5,
      color: d.dark ? "9FB39A" : MUTED, margin: 0, valign: "middle",
    });
    s.addText(d.role, {
      x: d.x + 0.34, y: 2.58, w: colW - 0.68, h: 0.42, fontFace: JP, fontSize: 16, bold: true,
      color: d.dark ? WHITE : PINE, margin: 0, valign: "middle",
    });
    s.addShape(pres.ShapeType.roundRect, {
      x: d.x + 0.34, y: 3.06, w: colW - 0.68, h: 0.66, rectRadius: 0.06,
      fill: { color: d.dark ? "1B3A2B" : SURF }, line: { color: d.dark ? SAGE : "D3DECD", width: 1 },
    });
    s.addText("「" + d.msg + "」", {
      x: d.x + 0.46, y: 3.06, w: colW - 0.92, h: 0.66, fontFace: JP, fontSize: 12.5, bold: true,
      color: d.dark ? WASABI : PINE, margin: 0, valign: "middle",
    });
    s.addText(d.goal, {
      x: d.x + 0.34, y: 3.88, w: colW - 0.68, h: 0.34, fontFace: JP, fontSize: 12, bold: true,
      color: d.dark ? "C9D6C6" : SAGE, margin: 0, valign: "middle",
    });
    d.pts.forEach((p, i) => {
      const y = 4.3 + i * 0.68;
      s.addShape(pres.ShapeType.ellipse, {
        x: d.x + 0.38, y: y + 0.14, w: 0.16, h: 0.16,
        fill: { color: d.dark ? WASABI : SAGE }, line: { color: d.dark ? WASABI : SAGE },
      });
      s.addText(p, {
        x: d.x + 0.68, y, w: colW - 1.02, h: 0.62, fontFace: JP, fontSize: 11.5,
        color: d.dark ? "E4EBE1" : TEXT, margin: 0, valign: "middle", lineSpacingMultiple: 1.2,
      });
    });
  });

  s.addNotes(
    "【1:45-2:25】そこで設計方針です。前と後で、相手に担ってもらう役割を変えます。／開始前、相手は「共同制作者」です。まだ売る商品がないので、売り込んだら嘘になる。それにKQSという基準は、KAMOSUが名乗っただけでは何の権威もありません。使う人が一緒につくった、という事実だけが正当性になります。だからメッセージは「一緒に言葉をつくりませんか」。／開始後、相手は「選択者」です。商品と実績があるので、約束ではなく証拠で語れる。メッセージは「これで目的に合わせて選べます」。伝える範囲も、国内のプロから海外や最終消費者まで広げます。"
  );
}

/* ---------------------------------------------------------- helper: target overview slide */
function overviewSlide(num, kicker, title, lead, items, leadTone) {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  slideTitle(s, num, title, kicker);

  s.addShape(pres.ShapeType.roundRect, { x: M, y: 1.46, w: CW, h: 0.62, rectRadius: 0.06, fill: { color: leadTone }, line: { color: leadTone } });
  s.addText(lead, {
    x: M + 0.3, y: 1.46, w: CW - 0.6, h: 0.62, fontFace: JP, fontSize: 14, bold: true, color: WHITE, margin: 0, valign: "middle",
  });

  items.forEach((it, i) => {
    const y = 2.34 + i * 0.92;
    const top = i === 0;
    s.addShape(pres.ShapeType.roundRect, {
      x: M, y, w: CW, h: 0.78, rectRadius: 0.06,
      fill: { color: top ? SURF : WHITE }, line: { color: top ? PINE : "DDE4D8", width: top ? 1.5 : 1 },
    });
    s.addShape(pres.ShapeType.ellipse, {
      x: M + 0.26, y: y + 0.19, w: 0.4, h: 0.4,
      fill: { color: top ? PINE : SAGE }, line: { color: top ? PINE : SAGE },
    });
    s.addText(String(i + 1), {
      x: M + 0.26, y: y + 0.19, w: 0.4, h: 0.4, fontFace: "Arial", fontSize: 13, bold: true,
      color: top ? WASABI : WHITE, align: "center", valign: "middle", margin: 0,
    });
    s.addText(it.name, {
      x: M + 0.82, y, w: 4.3, h: 0.78, fontFace: JP, fontSize: 13, bold: true,
      color: PINE, margin: 0, valign: "middle",
    });
    s.addText(it.why, {
      x: M + 5.2, y, w: CW - 5.5 - (top ? 1.15 : 0), h: 0.78, fontFace: JP, fontSize: 12,
      color: TEXT, margin: 0, valign: "middle", lineSpacingMultiple: 1.15,
    });
    if (top) {
      s.addShape(pres.ShapeType.roundRect, {
        x: M + CW - 1.06, y: y + 0.24, w: 0.82, h: 0.3, rectRadius: 0.05,
        fill: { color: PINE }, line: { color: PINE },
      });
      s.addText("最重要", {
        x: M + CW - 1.06, y: y + 0.24, w: 0.82, h: 0.3, fontFace: JP, fontSize: 9.5, bold: true,
        color: WASABI, align: "center", valign: "middle", margin: 0,
      });
    }
  });
  return s;
}

/* ---------------------------------------------------------- 5. 開始前 ターゲット */
{
  const s = overviewSlide(
    4, "BEFORE LAUNCH", "事業開始前｜コミュニケーションターゲット",
    "「顧客」ではなく「事業を成立させるために必要な人」から順に並べる",
    [
      { name: "トップランクの料理人\n（高級寿司・日本料理店の板前）", why: "KQSに「これは使える」という正当性を与えられる唯一の存在。最上位の板前が参加していること自体が、後の全ての説得材料になる" },
      { name: "天然わさび農家と産地\n（自治体・土地改良区を含む）", why: "Terroirの供給源であり、将来の事業承継の相手。農地と水利は資本では買えず、地域の合意が要る" },
      { name: "植物工場・栽培技術パートナー\n（NEXTAGE／アライアンス工場候補）", why: "Premium・Essentialの供給力そのもの。設備を持たないKAMOSUは、彼らが乗ってくれなければ商品が存在しない" },
      { name: "椿本チエイン経営層\n（出資者・意思決定者）", why: "Phase 0の資金と信用力の出し手。社内で「わさび」を事業として通すための説明が要る" },
      { name: "研究機関・専門メディア\n（静岡県立大学 等）", why: "「測る」ことの学術的裏づけ。KAMOSU単独では自称に留まる主張を、第三者の言葉に変える" },
    ],
    PINE
  );
  s.addNotes(
    "【2:25-2:55】事業開始前のターゲットです。並べ方の考え方は、顧客ではなく「事業を成立させるために必要な人」から順に、です。／最重要は①トップランクの料理人。KQSは私たちが名乗るだけでは何の権威もない。最上位の板前が「これは使える」と言った事実だけが正当性になります。②天然わさび農家と産地。ここは資本では解決できず、地域の合意に時間がかかるので、開始前から通う必要があります。③植物工場。設備を持たない私たちは彼らが乗らなければ商品が存在しません。④出資者である椿本の経営層。⑤研究機関とメディアです。"
  );
}

/* ---------------------------------------------------------- helper: message/media table */
function tableSlide(num, kicker, title, lead, leadTone, rows, footnote) {
  const s = pres.addSlide();
  s.background = { color: WHITE };
  slideTitle(s, num, title, kicker);

  s.addText(lead, {
    x: M, y: 1.4, w: CW, h: 0.34, fontFace: JP, fontSize: 12, color: MUTED, margin: 0, valign: "middle",
  });

  const head = ["ターゲット", "伝える内容（コアメッセージ）", "伝えるために使うメディア・手段"].map((t) => ({
    text: t,
    options: { fill: { color: leadTone }, color: WHITE, bold: true, fontSize: 11.5, fontFace: JP, align: "left", valign: "middle" },
  }));

  const body = rows.map((r, i) => {
    const bg = i % 2 === 0 ? SURF : WHITE;
    return [
      { text: r[0], options: { fill: { color: bg }, color: PINE, bold: true, fontSize: 10.5, fontFace: JP, valign: "middle" } },
      { text: r[1], options: { fill: { color: bg }, color: TEXT, fontSize: 10.5, fontFace: JP, valign: "middle" } },
      { text: r[2], options: { fill: { color: bg }, color: TEXT, fontSize: 10.5, fontFace: JP, valign: "middle" } },
    ];
  });

  s.addTable([head, ...body], {
    x: M, y: 1.82, w: CW, colW: [2.55, 4.35, 5.19],
    border: { type: "solid", color: "D5DED0", pt: 1 },
    margin: [7, 9, 7, 9], autoPage: false, rowH: 0.82,
  });

  if (footnote) {
    s.addText(footnote, {
      x: M, y: 6.86, w: CW, h: 0.36, fontFace: JP, fontSize: 10, color: SAGE, italic: true, margin: 0, valign: "middle",
    });
  }
  return s;
}

/* ---------------------------------------------------------- 6. 開始前 内容×メディア */
{
  const s = tableSlide(
    5, "BEFORE LAUNCH", "事業開始前｜伝える内容とメディア・手段",
    "共通姿勢：売り込まない。「まだ無いもの」を一緒につくる相手として招く。",
    PINE,
    [
      ["① トップランクの料理人",
       "「格付けではありません。あなたが選ぶための言葉を、一緒につくらせてください」＋ ブラインドで品質差を体験してもらう",
       "個別訪問／ブラインド・テイスティング会（キラーデモ）／KQS外部委員への就任依頼／産地への同行"],
      ["② 天然わさび農家・産地",
       "「買い叩きません。主役はあなたの名前です。そして、辞めるときの引き継ぎ手になります」",
       "産地への反復訪問（頻度そのものが信頼になる）／生産者座談会／地域紙・自治体・農業委員会・土地改良区への説明"],
      ["③ 植物工場・技術パートナー",
       "「全量買い取ります。売り先を探さなくていい。作り分けのレシピは共同開発の資産にします」",
       "個別商談／KQSクラス仕様書（試作版）の提示／共同試験栽培プロジェクト／業界展示会"],
      ["④ 椿本チエイン経営層",
       "「目的地は大きい。ただし今年の意思決定はPhase 0の0.5億円だけです」（段階ゲート型の提案）",
       "投資委員会への提案／実物デモ（その場ですりおろして試食）／社内報での新規事業ストーリー発信"],
      ["⑤ 研究機関・専門メディア",
       "「わさびは、まだ誰も測っていない」― コーヒーやサフランにはある規格が、わさびにだけ無いという学術的空白の提示",
       "共同研究契約／学会・研究会での発表／食の専門誌・業界紙への寄稿"],
    ],
    "※ 意図的に伝えないこと：KQSの測定手法と閾値の中身。垂直統合の大手による模倣リスクが最も高いため、開始前は開示を最小限にとどめる。"
  );
  s.addNotes(
    "【2:55-3:35】何を、どう伝えるか。共通姿勢は「売り込まない」です。／料理人には、格付けを押しつけるのではなく「あなたが選ぶための言葉を一緒につくらせてほしい」と言い、ブラインドテイスティングで実際に体験してもらいます。／農家には「買い叩かない、主役はあなたの名前、そして辞めるときの引き継ぎ手になる」。手段は反復訪問で、通う頻度そのものが信頼になります。／工場には「全量買い取るので売り先を探さなくていい」。／椿本の経営層には「目的地は大きいが、今年の判断は0.5億だけ」と段階を切って提案します。／最後に一点、意図的に伝えないことも設計しています。KQSの測定手法と閾値は、模倣リスクが最も高いので開始前は開示を最小限にします。"
  );
}

/* ---------------------------------------------------------- 7. 開始後 ターゲット */
{
  const s = overviewSlide(
    6, "AFTER LAUNCH", "事業開始後｜コミュニケーションターゲット",
    "供給が増えるほど価格は下がる。だから需要側の裾野を、同じ速さで広げにいく",
    [
      { name: "料理人・仕入担当\n（国内 → 海外の日本料理店）", why: "Premium・Terroirの直接の買い手。ここでKQSが実際に「選ぶ道具」として使われるかが、事業全体の証明になる" },
      { name: "国内外ディストリビューター\n（JFC／Wismettac／金印物産 等）", why: "自社では届かない店舗群への到達チャネル。彼らが売れる状態にすることが販売量を決める" },
      { name: "Essential顧客\n（ホテル・ケータリング・食品メーカー）", why: "西洋わさびからの切替層。市場全体の70%を占める模倣品市場を取りにいく、需要拡大の本体" },
      { name: "食通・メディア・海外の日本食ファン\n（最終消費者）", why: "Terroirの物語の受け手。「本わさびを指名する消費者」が生まれて初めて、料理店が使う理由が強くなる" },
      { name: "生産者コミュニティ\n（Producers' Council 参画者）", why: "離脱を防ぐ求心力。KAMOSUが伸びると自分の取り分も増える、を数字で見せ続ける相手" },
    ],
    INK
  );
  s.addNotes(
    "【3:35-4:05】事業開始後です。前提が変わります。供給が増えれば価格は必ず下がる。ブランドは経済原則を無効にできません。だから需要側の裾野を、供給拡大と同じ速さで広げにいく必要があります。／①料理人はKQSが実際に選ぶ道具として使われるかの証明の場。②ディストリビューターは自社では届かない店に届くチャネル。③Essential顧客が需要拡大の本体で、世界のわさび市場の7割を占める模倣品市場がターゲットです。④最終消費者。本わさびを指名する消費者が生まれて初めて、料理店が使う理由が強くなります。⑤そして生産者コミュニティ、離脱を防ぐ相手です。"
  );
}

/* ---------------------------------------------------------- 8. 開始後 内容×メディア */
{
  const s = tableSlide(
    7, "AFTER LAUNCH", "事業開始後｜伝える内容とメディア・手段",
    "共通姿勢：約束ではなく、証拠を出す。測った数字と、実際の履歴で語る。",
    INK,
    [
      ["① 料理人・仕入担当",
       "「このロットはこういう特性です」＋「切らさない・ブレない」の実績（欠品率・納期遵守率の開示）",
       "出荷ロット同梱のKQSプロファイルカード／QRによる生産履歴表示／専任営業／シェフとの共同商品開発"],
      ["② ディストリビューター",
       "年間供給カレンダーと品質保証。「Real Wasabi」を自分で売り切るための道具一式を渡す",
       "国際食品見本市（FOODEX 等）／代理店向け商品研修／多言語カタログ・販売ツール／サンプルキット"],
      ["③ Essential顧客",
       "「単価ではなく総導入コストで見れば、本わさびへの切替は合う」（歩留まり・作業時間・ロスまで含めて比較）",
       "導入シミュレーション資料／サンプル出荷＋顧客の製造ラインでの実地テスト／業務用食品展示会／BtoB専門誌"],
      ["④ 食通・メディア・海外ファン",
       "「この一本は、誰が、どの沢で、どの水でつくったか」― 畳石式わさび田の風景と生産者の物語",
       "産地ドキュメンタリー映像／店頭・メニューでの生産者表示／料理店との共同イベント／SNS・報道"],
      ["⑤ 生産者コミュニティ",
       "「KAMOSUが伸びると、あなたの取り分も増える」― 分配額とベンチマークを実数で開示する",
       "年次 Producers' Council／データポータル（自拠点のベンチマーク還元）／利益分配の実績レポート"],
    ],
    "※ 開始前との違い：相手の「言葉」を借りて語る段階へ。KAMOSUが説明するより、使っている料理人が語るほうが強い。"
  );
  s.addNotes(
    "【4:05-4:40】開始後の共通姿勢は「約束ではなく証拠を出す」です。／料理人には、ロットに同梱するKQSプロファイルカードで特性を示し、欠品率と納期遵守率という実績で「切らさない・ブレない」を証明します。／ディストリビューターには、自分で売り切れる道具一式を渡す。／Essential顧客には、単価ではなく歩留まりや作業時間まで含めた総導入コストで比較してもらい、実際に自社ラインでテストしてもらいます。／最終消費者には、畳石式わさび田の風景と生産者の物語を映像やSNSで届けます。／そして生産者には、分配額を実数で開示し続けます。／開始前との一番の違いは、KAMOSUが説明するのではなく、使っている料理人に語ってもらう段階に入ることです。"
  );
}

/* ---------------------------------------------------------- 9. まとめ */
{
  const s = pres.addSlide();
  s.background = { color: INK };
  s.addShape(pres.ShapeType.ellipse, {
    x: 11.2, y: -1.2, w: 4.4, h: 4.4, fill: { color: PINE, transparency: 55 }, line: { color: PINE, transparency: 100 },
  });

  s.addText("SUMMARY", {
    x: M, y: 0.5, w: CW, h: 0.34, fontFace: "Arial", fontSize: 11, bold: true, color: WASABI, charSpacing: 4, margin: 0, valign: "middle",
  });
  s.addText("事業開始前の仕込みが、そのまま開始後の資産になる", {
    x: M, y: 0.9, w: CW, h: 0.62, fontFace: JP, fontSize: 28, bold: true, color: WHITE, margin: 0, valign: "middle",
  });

  const items = [
    { n: "言葉", t: "言葉が資産になる", d: "開始前に料理人と共作したKQSが、開始後はそのまま商品の説明書になる。外から借りた基準ではないので、誰にも真似されない。" },
    { n: "関係", t: "関係が販路と物語になる", d: "開始前に通い続けた産地と工場が、開始後の供給責任と、Terroirの物語の源になる。資本では買えない部分。" },
    { n: "一貫", t: "言い続けることは、ひとつだけ", d: "「本わさびを、同じ商品として比べさせない」。相手が変わっても、開始前から開始後まで、この一文だけは変えない。" },
  ];
  const cw = (CW - 0.4 * 2) / 3;
  items.forEach((it, i) => {
    const x = M + i * (cw + 0.4);
    s.addShape(pres.ShapeType.roundRect, {
      x, y: 1.95, w: cw, h: 2.95, rectRadius: 0.08, fill: { color: "1B3529" }, line: { color: "35563F", width: 1 },
    });
    s.addShape(pres.ShapeType.ellipse, { x: x + 0.32, y: 2.28, w: 0.62, h: 0.62, fill: { color: WASABI }, line: { color: WASABI } });
    s.addText(it.n, {
      x: x + 0.32, y: 2.28, w: 0.62, h: 0.62, fontFace: JP, fontSize: 12, bold: true, color: INK, align: "center", valign: "middle", margin: 0,
    });
    s.addText(it.t, {
      x: x + 0.32, y: 3.10, w: cw - 0.64, h: 0.5, fontFace: JP, fontSize: 15, bold: true, color: WASABI, margin: 0, valign: "middle",
    });
    s.addText(it.d, {
      x: x + 0.32, y: 3.66, w: cw - 0.64, h: 1.10, fontFace: JP, fontSize: 11.5, color: "D9E2D5", margin: 0, valign: "top", lineSpacingMultiple: 1.3,
    });
  });

  s.addShape(pres.ShapeType.roundRect, { x: M, y: 5.35, w: CW, h: 1.22, rectRadius: 0.08, fill: { color: WASABI }, line: { color: WASABI } });
  s.addText("KAMOSUのコミュニケーションは、商品を知らせる活動ではない。\n「本わさびの選び方」そのものを、市場に手渡していく活動である。", {
    x: M + 0.4, y: 5.35, w: CW - 0.8, h: 1.22, fontFace: JP, fontSize: 15.5, bold: true, color: INK, margin: 0, valign: "middle", lineSpacingMultiple: 1.3,
  });

  s.addNotes(
    "【4:40-5:00】まとめます。事業開始前の仕込みは、そのまま開始後の資産になります。／一つ、言葉。開始前に料理人と一緒につくったKQSが、開始後はそのまま商品の説明書になる。外から借りた基準ではないので真似されません。／二つ、関係。開始前に通い続けた産地と工場が、開始後の供給責任とTerroirの物語の源になります。／三つ、言い続けることはひとつだけ。「本わさびを、同じ商品として比べさせない」。相手が変わっても、この一文は変えません。／KAMOSUのコミュニケーションは、商品を知らせる活動ではなく、本わさびの選び方そのものを市場に手渡していく活動です。以上です。"
  );
}

pres.writeFile({ fileName: "KAMOSU_communication_design.pptx" }).then(() => console.log("written"));
