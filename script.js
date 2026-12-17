/* ==========================================================
   语文自习小站 · 共用逻辑
   结构：
     一、内容数据（要替换的内容都在这一段）
     二、通用工具（toast / 复制 / 外链提示）
     三、自习室：金句库（左侧分类按钮）
     四、作文真题：题目切换 + 思路本地保存
     五、番茄钟
   ========================================================== */

/* ==========================================================
   一、内容数据（改这里就够了）
   ========================================================== */

/* 金句库：三个类别，对应左侧三个分类按钮。
   items 里每一条已经是统一格式「句子——《出处》作者」，
   没有出处的只写作者，两样都没有就只写句子。
   要加句子，直接在对应类别的 items 里加一行字符串即可。
   color 是这一类的颜色，按钮和悬停高亮都跟着它走。 */
var QUOTES = [
  {
    key: "zheli",
    name: "哲理思辨",
    color: "#3F6B5C",
    items: [
      "人是一根能思想的苇草。——《思想录》帕斯卡尔",
      "我们曾如此期盼外界的认可，到最后才知道，世界是自己的，与他人毫无关系。——杨绛",
      "一个人知道自己为什么而活，就可以忍受任何一种生活。——尼采",
      "生活是属于每个人自己的感受，不属于任何别人的看法。——《活着》余华",
      "真正的强大不是对抗，而是允许发生。允许遗憾，愚蠢，丑恶，虚伪，允许付出没有回报。——《晚熟的人》莫言",
      "万物皆有裂痕，那是光照进来的地方。——《颂歌》莱昂纳德·科恩",
      "自由不是让你想做什么就做什么，自由是教你不想做什么，就可以不做什么。——康德",
      "如果你独处时感到寂寞，这说明你没有和自己成为好朋友。——萨特",
      "人之所以走入迷途，并不是由于他的无知，而是由于他自以为知。——《爱弥儿》卢梭",
      "一切伟大的行动，和一切伟大的思想，其发端往往都微不足道。——《西西弗神话》加缪",
      "不必太纠结当下，也不必太忧虑未来，当你经历过一些事情的时候，眼前的风景已经和从前不一样了。——《挪威的森林》村上春树",
      "真理不是被发现，而是被制造。——福柯",
      "思维不是在空容器中填装，而是在经验中生长。——杜威",
      "什么是路？启程的宣言写在脚步消失之处。——阿多尼斯",
      "知识可以传授，智慧只能体验。——《悉达多》黑塞",
      "文明死于自杀，而非他杀。——汤因比",
      "道德不能代替技术，犹如技术不能代替道德。——黄仁宇",
      "文化的自觉在于各美其美，美美与共。——《乡土中国》费孝通",
      "技术让世界触手可及，却让生活无处扎根。——项飙",
      "自由从不降临人类，人类必须上升至自由。——柏林墙诗人",
      "像山一样思考，才能理解生态共同体。——利奥波德",
      "真正幸福需要整个世界的幸福来支撑。——《银河铁道之夜》宫泽贤治",
      "人类控制自然的想法实属狂妄。——《寂静的春天》蕾切尔·卡森",
      "传统往往比我们想象的更年轻。——《传统的发明》霍布斯鲍姆",
      "历史的毛细血管里流淌着真正的生命。——王笛",
      "谁控制过去就控制未来，谁控制现在就控制过去。——《1984》奥威尔",
      "现代人用消费主义填补存在主义的空虚。——《逃避自由》弗洛姆",
      "未被意识化的命运终将重演为宿命。——荣格",
      "真理的国度没有道路，只有永恒的迷途。——《审判》卡夫卡",
      "胆小鬼连幸福都会害怕，碰到棉花也会受伤。——《人间失格》太宰治",
      "美在即将毁灭的瞬间达到巅峰。——《金阁寺》三岛由纪夫"
    ]
  },
  {
    key: "jiaguo",
    name: "家国情怀",
    color: "#B23A2E",
    items: [
      "为什么我的眼里常含泪水？因为我对这土地爱得深沉。——艾青",
      "苟利国家生死以，岂因祸福避趋之。——林则徐",
      "先天下之忧而忧，后天下之乐而乐。——范仲淹",
      "人生自古谁无死，留取丹心照汗青。——文天祥",
      "清澈的爱，只为中国。",
      "愿以吾辈之青春，捍卫盛世之中华。",
      "家是最小国，国是千万家。",
      "小家的炊烟袅袅，大国的河清海晏。",
      "好好生活、平安顺遂、热爱生活、努力向上，就是普通人最温柔的爱国。",
      "天地存肝胆，江山阅鬓华。——顾炎武",
      "寄意寒星荃不察，我以我血荐轩辕。——鲁迅",
      "愿得此身长报国，何须生入玉门关。——戴叔伦",
      "我以我血献后土，换得神州永太平。——车耀先",
      "与其忍辱生，毋宁报国死。——何香凝",
      "闲居非吾志，甘心赴国忧。——曹植",
      "白眼观天下，丹心报国家。——宋教仁",
      "一身报国有万死，双鬓向人无再青。——陆游",
      "未惜头颅新故国，甘将热血沃中华。——赵一曼",
      "宁可枝头抱香死，何曾吹落北风中。——郑思肖",
      "只解沙场为国死，何须马革裹尸还。——徐锡麟"
    ]
  },
  {
    key: "jiguang",
    name: "吉光片羽",
    color: "#A9791C",
    items: [
      "春天是没有国籍的，白云是世界的公民，万物蓬勃生长，从不为人间的困顿停下脚步。——《人间食粮》纪德",
      "草木不会哀悼昨日的枯败，新芽顶着泥土破土，每一寸生长，都是生命永不妥协的热烈。——《瓦尔登湖》梭罗",
      "阳光在云隙间不断移动，把一束束明亮的光线在大地上来回投射。云块遮蔽的地方是冰凉清晰的，光线照射的地方是灿烂恍惚。这斑斓，浩荡的世界。——《我的阿勒泰》李娟",
      "我们身上藏着旷野，藏着不曾枯萎的原野，纵使身处逼仄人间，心底仍有草木肆意疯长。——《西西弗斯神话》加缪",
      "春天按时到来，保证这颗星球不会死去。——《比如摇滚与写作》史铁生",
      "只是一想到你，世界在明亮的光晕里倒退／一些我们以为永恒的，包括时间／都不堪一击。——《今夜，我特别想你》余秀华",
      "我的眼泪像佛法一样尊贵／我从未见识过它／春天，我的眼泪化成一只鱼／我没有力气避免爱情。——《春天，我的眼睛化成一只鱼》包慧怡",
      "美是世上的一大客观存在，就像阳光、春光，或者如同我们称之为月亮的，银色贝壳般在黑水中的倒影。——《道林·格雷的画像》王尔德",
      "冬天是真的来了，寒流让山峦安静。在一切的峰顶，当生命面临最严酷的冰纪，我也将安静。——《十种寂寞》简媜",
      "生命犹如／这个星球最后的天书／而构成他的一切／都在生锈，都在重写。——《实验室的下午茶》李元胜",
      "你未看此花时，此花与汝心同归于寂。你来看此花时，则此花颜色一时明白起来。便知此花不在你的心外。——《传习录》王阳明",
      "昨天就像是一场六月的梦，凉爽、晴朗，所有的绿色都在闪光，而深蓝色的海洋平展如镜。我整天都奇怪地感到幸福。——《独居日记》梅·萨藤",
      "灯光熄灭之后，天上的星光就会越来越明亮。你抬头看着满天回旋流转的灿烂星光，那种感觉，就像看着宇宙的心脏缓缓搏动。——《奇风岁月》罗伯特·麦卡蒙",
      "只消山水光中，无事过这一夏。——辛弃疾",
      "窗间梅熟落蒂，墙下笋成出林。连雨不知春去，一晴方觉夏深。——范成大",
      "客路那知岁序移，忽惊春到小桃枝。——赵鼎",
      "风老莺雏，雨肥梅子，午阴嘉树清圆。——周邦彦",
      "青山一夜，对我头先白。——辛弃疾"
    ]
  }
];

/* 作文真题
   74 题的数据在 data-questions.js（只有作文真题页加载它），
   本文件不再内置题目，避免首页等页面白白下载几十 KB。 */

/* ==========================================================
   二、通用工具
   ========================================================== */

(function () {
  "use strict";

  /* ---------- toast 提示 ---------- */
  var toastEl = null;
  var toastTimer = null;

  function ensureToast() {
    if (toastEl) return toastEl;
    toastEl = document.createElement("div");
    toastEl.className = "toast";
    toastEl.setAttribute("role", "status");
    toastEl.setAttribute("aria-live", "polite");
    document.body.appendChild(toastEl);
    return toastEl;
  }

  function toast(msg) {
    if (!msg) return;
    var el = ensureToast();
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.classList.remove("show");
    }, 1800);
  }

  /* ---------- 复制到剪贴板 ---------- */
  function fallbackCopy(text) {
    var ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.position = "fixed";
    ta.style.top = "-1000px";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    ta.setSelectionRange(0, ta.value.length);
    var ok = false;
    try {
      ok = document.execCommand("copy");
    } catch (err) {
      ok = false;
    }
    document.body.removeChild(ta);
    if (!ok) throw new Error("copy failed");
  }

  function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(function () {
        fallbackCopy(text);
      });
    }
    return new Promise(function (resolve) {
      fallbackCopy(text);
      resolve();
    });
  }

  /* ---------- 站外链接提示 ---------- */
  document.addEventListener("click", function (e) {
    var a = e.target.closest ? e.target.closest("a") : null;
    if (!a) return;
    var href = a.getAttribute("href") || "";
    var isExternal = a.hasAttribute("data-external") || /^https?:\/\//i.test(href);
    if (!isExternal) return;
    if (a.target === "_blank" || a.hasAttribute("data-external")) {
      toast("将离开本站，在新窗口打开");
    }
  });

  /* 对外暴露一点小工具，供其它模块用 */
  window.SiteUtil = {
    toast: toast,
    copyText: copyText
  };

  /* ==========================================================
     三、自习室：金句库（左侧分类按钮 + 右侧句子列表）
     ========================================================== */

  (function initQuotes() {
    var rail = document.getElementById("cat-rail");
    var list = document.getElementById("quote-list");
    if (!rail || !list) return;

    var panel = document.getElementById("quote-panel");
    var catTitle = document.getElementById("quote-cat");
    var catCount = document.getElementById("quote-cat-count");
    var totalCount = document.getElementById("quote-count");
    var active = 0;
    var railBtns = [];

    function renderList(i) {
      var cat = QUOTES[i];
      if (!cat) return;
      if (panel) panel.style.setProperty("--cat", cat.color);
      if (catTitle) catTitle.textContent = cat.name;
      if (catCount) catCount.textContent = cat.items.length + " 句";

      list.innerHTML = "";
      cat.items.forEach(function (text) {
        var btn = document.createElement("button");
        btn.type = "button";
        btn.className = "quote";

        var cut = text.lastIndexOf("——");
        if (cut > -1) {
          var body = document.createElement("span");
          body.className = "q-text";
          body.textContent = text.slice(0, cut);

          var attr = document.createElement("span");
          attr.className = "q-attr";
          attr.textContent = "——" + text.slice(cut + 2);

          btn.appendChild(body);
          btn.appendChild(attr);
        } else {
          btn.textContent = text;
        }

        btn.setAttribute("aria-label", "复制： " + text);
        btn.addEventListener("click", function () {
          copyText(text).then(function () {
            toast("已复制");
          }).catch(function () {
            toast("复制失败，请长按手动选择这句");
          });
        });

        list.appendChild(btn);
      });
    }

    function setActive(i) {
      if (i === active) return;
      active = i;
      railBtns.forEach(function (b, k) {
        b.setAttribute("aria-pressed", k === active ? "true" : "false");
      });
      renderList(i);
    }

    rail.innerHTML = "";
    QUOTES.forEach(function (cat, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = "cat-btn";
      b.textContent = cat.name;
      b.style.setProperty("--cat", cat.color);
      b.setAttribute("aria-pressed", i === 0 ? "true" : "false");
      b.setAttribute("title", cat.name + "（" + cat.items.length + " 句）");
      b.addEventListener("click", function () { setActive(i); });
      railBtns.push(b);
      rail.appendChild(b);
    });

    var total = QUOTES.reduce(function (sum, cat) { return sum + cat.items.length; }, 0);
    if (totalCount) totalCount.textContent = "共 " + total + " 句";

    renderList(0);
  })();

  /* ==========================================================
     四、作文真题库：74 题 · 年份/卷别筛选 · 搜索 · 写作思路
     题目数据在 data-questions.js 里，只有本页会加载它
     ========================================================== */

  (function initEssay() {
    var bank = document.getElementById("view-bank");
    if (!bank) return;

    var LIST = typeof QUESTIONS !== "undefined" && QUESTIONS ? QUESTIONS : [];
    if (!LIST.length) return;

    var KEY = "yuwen.essay.draft.v3";
    var OLD_KEY = "yuwen.essay.draft.v2";

    var POOL = {};
    LIST.forEach(function (q) { POOL[keyOf(q)] = q; });

    var state = { year: "all", region: "all", q: "", desc: true };
    var openKey = null;

    var viewRec = document.getElementById("view-records");
    var listBox = document.getElementById("q-list");

    /* ---------- 字段整理 ---------- */

    function keyOf(q) {
      return [q.year, q.paper, q.section || "", q.no || ""].join("|");
    }

    function paperOf(q) {
      return [q.paper, q.no].filter(function (s) { return !!s; }).join(" · ");
    }

    function bodyOf(q) {
      return [q.intro, q.stem].filter(function (s) { return !!s; }).join("\n\n");
    }

    function reqOf(q) {
      var r = (q.req || "").replace(/^(要求：|【注意】)/, "");
      return r ? "要求：" + r : "";
    }

    function fullText(q) {
      var head = paperOf(q) + "（" + q.year + " 年" + (q.score ? " · " + q.score + " 分" : "") + "）";
      var parts = [head, bodyOf(q)];
      if (reqOf(q)) parts.push(reqOf(q));
      if (q.note) parts.push(q.note);
      return parts.join("\n\n");
    }

    function pad(n) {
      return n < 10 ? "0" + n : String(n);
    }

    function stamp() {
      var d = new Date();
      return d.getFullYear() + pad(d.getMonth() + 1) + pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes());
    }

    function fmtTime(ts) {
      if (!ts) return "";
      var d = new Date(ts);
      return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) +
        " " + pad(d.getHours()) + ":" + pad(d.getMinutes());
    }

    /* ---------- 本地存储 ---------- */

    function readDrafts() {
      var obj = {};
      try {
        var raw = localStorage.getItem(KEY);
        obj = raw ? JSON.parse(raw) : {};
      } catch (err) {
        obj = {};
      }
      if (!obj || typeof obj !== "object") obj = {};
      return obj;
    }

    function writeDrafts(obj) {
      try {
        localStorage.setItem(KEY, JSON.stringify(obj));
        return true;
      } catch (err) {
        return false;
      }
    }

    (function migrate() {
      if (Object.keys(readDrafts()).length) return;
      var old = {};
      try {
        old = JSON.parse(localStorage.getItem(OLD_KEY) || "{}") || {};
      } catch (err) {
        old = {};
      }
      var now = {};
      var moved = false;
      Object.keys(old).forEach(function (k) {
        if (typeof old[k] === "string" && old[k].trim()) {
          now[k] = { text: old[k], at: 0 };
          moved = true;
        }
      });
      if (moved) writeDrafts(now);
    })();

    function textOf(q) {
      var d = readDrafts()[keyOf(q)];
      return d && typeof d.text === "string" ? d.text : "";
    }

    function saveText(q, text) {
      var all = readDrafts();
      var k = keyOf(q);
      if (text.trim()) all[k] = { text: text, at: Date.now() };
      else delete all[k];
      return writeDrafts(all);
    }

    function entries() {
      var all = readDrafts();
      var out = [];
      Object.keys(all).forEach(function (k) {
        var d = all[k];
        if (d && typeof d.text === "string" && d.text.trim()) {
          out.push({ k: k, text: d.text, at: d.at || 0, q: POOL[k] || null });
        }
      });
      out.sort(function (a, b) { return (b.at || 0) - (a.at || 0); });
      return out;
    }

    /* ---------- 筛选条 ---------- */

    function buildChips(label, count, on, handler, cls) {
      var b = document.createElement("button");
      b.type = "button";
      b.className = cls + (on ? " on" : "");
      var t = document.createElement("span");
      t.textContent = label;
      b.appendChild(t);
      if (count != null) {
        var n = document.createElement("i");
        n.textContent = count;
        b.appendChild(n);
      }
      b.addEventListener("click", handler);
      return b;
    }

    function buildFilters() {
      var years = {};
      var regions = {};
      LIST.forEach(function (q) {
        years[q.year] = (years[q.year] || 0) + 1;
        var r = q.region || "其他";
        regions[r] = (regions[r] || 0) + 1;
      });

      var yBox = document.getElementById("year-chips");
      yBox.innerHTML = "";
      yBox.appendChild(buildChips("全部", LIST.length, state.year === "all", function () {
        state.year = "all";
        buildFilters();
        renderList();
      }, "chip"));

      Object.keys(years).sort().forEach(function (y) {
        yBox.appendChild(buildChips(y, years[y], state.year === y, function () {
          state.year = state.year === y ? "all" : y;
          buildFilters();
          renderList();
        }, "chip"));
      });

      var rBox = document.getElementById("region-row");
      rBox.innerHTML = "";
      rBox.appendChild(buildChips("不限卷别", LIST.length, state.region === "all", function () {
        state.region = "all";
        buildFilters();
        renderList();
      }, "region"));

      var order = ["全国", "北京", "天津", "上海", "江苏", "浙江"];
      Object.keys(regions)
        .sort(function (a, b) {
          var ia = order.indexOf(a);
          var ib = order.indexOf(b);
          if (ia < 0) ia = 99;
          if (ib < 0) ib = 99;
          return ia === ib ? regions[b] - regions[a] : ia - ib;
        })
        .forEach(function (r) {
          rBox.appendChild(buildChips(r, regions[r], state.region === r, function () {
            state.region = state.region === r ? "all" : r;
            buildFilters();
            renderList();
          }, "region"));
        });
    }

    /* ---------- 题目列表 ---------- */

    function visible() {
      var kw = (state.q || "").trim();
      var out = LIST.filter(function (q) {
        if (state.year !== "all" && q.year !== state.year) return false;
        if (state.region !== "all" && (q.region || "其他") !== state.region) return false;
        if (!kw) return true;
        return [q.year, q.paper, q.region, q.section, q.no, q.intro, q.stem, q.req, q.note]
          .join(" ").indexOf(kw) > -1;
      });
      out.sort(function (a, b) {
        if (a.year === b.year) return 0;
        return (a.year > b.year ? -1 : 1) * (state.desc ? 1 : -1);
      });
      return out;
    }

    function el(tag, cls, text) {
      var n = document.createElement(tag);
      if (cls) n.className = cls;
      if (text != null) n.textContent = text;
      return n;
    }

    function buildEditor(q) {
      var box = el("div", "editor");
      box.appendChild(el("h3", null, "写作思路"));

      var ta = el("textarea", "ed-text");
      ta.placeholder = "写审题思路";
      ta.spellcheck = false;
      ta.value = textOf(q);
      box.appendChild(ta);

      var foot = el("div", "editor-foot");
      var stat = el("span", "draft-stat");
      stat.appendChild(document.createTextNode("字数 "));
      var num = el("b", null, "0");
      stat.appendChild(num);
      foot.appendChild(stat);

      var row = el("div", "btn-row");

      function sync() {
        num.textContent = String(ta.value.replace(/\s/g, "").length);
      }

      function persist() {
        if (!saveText(q, ta.value)) {
          toast("本机存储不可用，内容不会保存");
          return false;
        }
        refreshCount();
        return true;
      }

      function mk(name, label, primary) {
        var b = el("button", "btn btn-sm" + (primary ? " btn-primary" : ""), label);
        b.type = "button";
        b.dataset.ed = name;
        return b;
      }

      var copyBtn = mk("copy", "复制题目");
      var expBtn = mk("export", "导出 TXT");
      var clrBtn = mk("clear", "清除");
      var saveBtn = mk("save", "保存", true);
      [copyBtn, expBtn, clrBtn, saveBtn].forEach(function (b) { row.appendChild(b); });
      foot.appendChild(row);
      box.appendChild(foot);

      ta.addEventListener("input", function () {
        sync();
        persist();
      });

      copyBtn.addEventListener("click", function () {
        copyText(fullText(q)).then(function () {
          toast("已复制");
        }).catch(function () {
          toast("复制失败，请手动选择文字");
        });
      });

      expBtn.addEventListener("click", function () {
        if (!ta.value.trim()) {
          toast("这道题的思路还是空的");
          return;
        }
        persistingExport(q, ta.value);
      });

      clrBtn.addEventListener("click", function () {
        if (!ta.value.trim()) {
          toast("这道题的思路还是空的");
          return;
        }
        if (!window.confirm("清除这道题的思路？清除后无法恢复。")) return;
        ta.value = "";
        sync();
        saveText(q, "");
        refreshCount();
        toast("已清除");
      });

      saveBtn.addEventListener("click", function () {
        if (!ta.value.trim()) {
          toast("还没写内容");
          return;
        }
        if (!saveText(q, ta.value)) {
          toast("本机存储不可用，内容不会保存");
          return;
        }
        refreshCount();
        toast("已保存");
      });

      sync();
      return box;
    }

    function persistingExport(q, text) {
      var lines = [
        "作文思路记录",
        "",
        "第 " + (LIST.indexOf(q) + 1) + " 题：" + paperOf(q),
        "出处：" + [q.year, q.region, q.section, q.no].filter(Boolean).join(" · ") +
          (q.score ? " · " + q.score + " 分" : ""),
        "",
        "【材料与任务】",
        bodyOf(q),
        "",
        "【要求】" + (reqOf(q) ? reqOf(q).replace(/^要求：/, "") : "（原卷未单独列出）"),
        q.note ? "【备注】" + q.note : "",
        "导出日期：" + new Date().toLocaleDateString("zh-CN"),
        "",
        "———— 我的思路 ————",
        "",
        text,
        ""
      ].filter(function (s) { return s !== undefined; }).join("\n");

      download(
        "思路-" + (q.year || "") + "-" + (paperOf(q) || "题目").replace(/[\\/:*?"<>|·]/g, "") +
          "-" + stamp() + ".txt",
        lines,
        "text/plain"
      );
      toast("已导出 TXT，可在下载记录里找");
    }

    function download(name, text, mime) {
      var blob = new Blob([text], { type: (mime || "text/plain") + ";charset=utf-8" });
      var url = URL.createObjectURL(blob);
      var a = document.createElement("a");
      a.href = url;
      a.download = name;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 2000);
    }

    function renderList() {
      var items = visible();
      var countOut = document.getElementById("list-count");
      if (countOut) countOut.textContent = items.length + " / " + LIST.length;

      listBox.innerHTML = "";
      if (!items.length) {
        listBox.appendChild(el("p", "muted", "没有符合条件的题目。"));
        return;
      }

      items.forEach(function (q) {
        var k = keyOf(q);
        var art = el("article", "q-item" + (k === openKey ? " open" : ""));
        art.dataset.k = k;

        var head = el("div", "q-item-head");
        head.appendChild(el("span", "q-year", q.year));
        head.appendChild(el("span", "q-dot"));
        if (q.score) head.appendChild(el("span", "q-score", q.score + " 分"));
        art.appendChild(head);

        art.appendChild(el("p", "q-paper", paperOf(q)));
        var body = el("div", "q-body");
        bodyOf(q).split(/\n\s*\n/).forEach(function (para) {
          body.appendChild(el("p", "q-para", para));
        });
        art.appendChild(body);

        if (reqOf(q)) art.appendChild(el("p", "q-req", reqOf(q)));
        if (q.note) art.appendChild(el("p", "q-region", q.note));

        var acts = el("div", "q-acts");
        var wBtn = el("button", "q-act", "写思路 →");
        wBtn.type = "button";
        wBtn.dataset.act = "write";
        var draft = textOf(q);
        if (draft.trim()) {
          wBtn.appendChild(el("span", "q-act-flag", "已写 " + draft.replace(/\s/g, "").length + " 字"));
        }
        var cBtn = el("button", "q-act dim", "复制原文");
        cBtn.type = "button";
        cBtn.dataset.act = "copy";
        acts.appendChild(wBtn);
        acts.appendChild(cBtn);
        art.appendChild(acts);

        if (k === openKey) art.appendChild(buildEditor(q));

        listBox.appendChild(art);
      });
    }

    listBox.addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest("[data-act]") : null;
      if (!btn || btn.dataset.ed) return;
      var item = btn.closest(".q-item");
      var q = item ? POOL[item.dataset.k] : null;
      if (!q) return;

      if (btn.dataset.act === "write") {
        openKey = openKey === keyOf(q) ? null : keyOf(q);
        renderList();
      } else if (btn.dataset.act === "copy") {
        copyText(fullText(q)).then(function () {
          toast("已复制");
        }).catch(function () {
          toast("复制失败，请手动选择文字");
        });
      }
    });

    /* ---------- 思路记录 ---------- */

    function refreshCount() {
      var n = entries().length;
      var badge = document.getElementById("rec-count");
      if (badge) badge.textContent = String(n);
    }

    function renderRecords() {
      var es = entries();
      var box = document.getElementById("rec-list");
      var total = document.getElementById("rec-total");
      if (total) total.textContent = "共 " + es.length + " 条";
      box.innerHTML = "";

      if (!es.length) {
        box.appendChild(el("p", "muted", "还没有写过的思路。"));
        return;
      }

      es.forEach(function (e) {
        var item = el("article", "rec-item");

        var h = el("h3");
        h.appendChild(document.createTextNode(e.q ? paperOf(e.q) : "已移除的题目"));
        if (e.q) h.appendChild(el("span", null, e.q.year + " 年"));
        item.appendChild(h);

        var text = e.text.replace(/\s+/g, " ").trim();
        item.appendChild(el("p", "rec-text", text.length > 90 ? text.slice(0, 90) + "…" : text));

        var meta = el("div", "rec-meta");
        meta.appendChild(el("span", null, fmtTime(e.at) || "（旧记录）"));
        var del = el("button", "rec-del", "删除");
        del.type = "button";
        del.dataset.k = e.k;
        meta.appendChild(del);
        item.appendChild(meta);

        box.appendChild(item);
      });
    }

    document.getElementById("rec-list").addEventListener("click", function (e) {
      var btn = e.target.closest ? e.target.closest(".rec-del") : null;
      if (!btn) return;
      var k = btn.dataset.k;
      if (!window.confirm("删除这条思路？删除后无法恢复。")) return;
      var all = readDrafts();
      delete all[k];
      writeDrafts(all);
      renderRecords();
      refreshCount();
      renderList();
      toast("已删除");
    });

    function showRecords() {
      renderRecords();
      bank.hidden = true;
      viewRec.hidden = false;
      window.scrollTo(0, 0);
    }

    function showBank() {
      viewRec.hidden = true;
      bank.hidden = false;
      renderList();
      window.scrollTo(0, 0);
    }

    document.getElementById("go-records").addEventListener("click", function (e) {
      e.preventDefault();
      showRecords();
    });
    document.getElementById("go-records-btn").addEventListener("click", showRecords);
    document.getElementById("rec-back").addEventListener("click", showBank);

    document.getElementById("rec-md").addEventListener("click", function () {
      var es = entries();
      if (!es.length) {
        toast("还没有思路记录");
        return;
      }
      var lines = ["# 作文思路记录", ""];
      es.forEach(function (e) {
        lines.push("## " + (e.q ? paperOf(e.q) + " · " + e.q.year + " 年" : "已移除的题目"));
        if (e.at) lines.push("时间：" + fmtTime(e.at));
        lines.push("");
        lines.push(e.text);
        lines.push("");
      });
      download("思路记录-" + stamp() + ".md", lines.join("\n"), "text/markdown");
      toast("已导出 Markdown");
    });

    document.getElementById("rec-json").addEventListener("click", function () {
      var es = entries();
      if (!es.length) {
        toast("还没有思路记录");
        return;
      }
      var payload = {
        app: "yuwen",
        type: "essay-drafts",
        version: 1,
        exportedAt: new Date().toISOString(),
        drafts: readDrafts()
      };
      download("思路备份-" + stamp() + ".json", JSON.stringify(payload, null, 2), "application/json");
      toast("已备份 JSON");
    });

    var fileInput = document.getElementById("rec-import");
    document.getElementById("rec-import-btn").addEventListener("click", function () {
      fileInput.click();
    });

    fileInput.addEventListener("change", function () {
      var file = fileInput.files && fileInput.files[0];
      if (!file) return;
      var reader = new FileReader();
      reader.onload = function () {
        var obj = null;
        try {
          obj = JSON.parse(String(reader.result));
        } catch (err) {
          toast("这个文件读不出来，确认是备份的 JSON");
          fileInput.value = "";
          return;
        }
        var src = obj && obj.drafts && typeof obj.drafts === "object" ? obj.drafts : obj;
        if (!src || typeof src !== "object") {
          toast("文件里没有思路记录");
          fileInput.value = "";
          return;
        }
        var all = readDrafts();
        var added = 0;
        Object.keys(src).forEach(function (k) {
          var v = src[k];
          var text = typeof v === "string" ? v : v && typeof v.text === "string" ? v.text : "";
          if (!text.trim()) return;
          var at = v && typeof v.at === "number" ? v.at : Date.now();
          all[k] = { text: text, at: at };
          added += 1;
        });
        writeDrafts(all);
        fileInput.value = "";
        renderRecords();
        refreshCount();
        toast(added ? "导入 " + added + " 条" : "文件里没有可导入的内容");
      };
      reader.readAsText(file, "utf-8");
    });

    /* ---------- 搜索与排序 ---------- */

    var search = document.getElementById("search");
    search.addEventListener("input", function () {
      state.q = search.value;
      renderList();
    });

    var sortBtn = document.getElementById("btn-sort");
    sortBtn.addEventListener("click", function () {
      state.desc = !state.desc;
      sortBtn.textContent = state.desc ? "年份：新 → 旧" : "年份：旧 → 新";
      renderList();
    });

    buildFilters();
    renderList();
    refreshCount();
  })();

  /* ==========================================================
     五、番茄钟
     ========================================================== */

  (function initTomato() {
    var ring = document.getElementById("ring-progress");
    if (!ring) return;

    var MINUTES = { focus: 25, break: 5 };
    var state = {
      mode: "focus",
      mins: { focus: MINUTES.focus, break: MINUTES.break },
      totalMs: MINUTES.focus * 60000,
      remainMs: MINUTES.focus * 60000,
      endAt: 0,
      running: false,
      interval: null
    };

    var timeText = document.getElementById("time-text");
    var timeMode = document.getElementById("time-mode");
    var minuteVal = document.getElementById("minute-val");
    var btnStart = document.getElementById("btn-start");
    var btnPause = document.getElementById("btn-pause");
    var btnReset = document.getElementById("btn-reset");
    var btnMinus = document.getElementById("btn-minus");
    var btnPlus = document.getElementById("btn-plus");
    var modeBtns = document.querySelectorAll("[data-mode]");
    var todayOut = document.getElementById("today-count");
    var modal = document.getElementById("modal");
    var modalTitle = document.getElementById("modal-title");
    var modalText = document.getElementById("modal-text");
    var modalClose = document.getElementById("modal-close");
    var modalSwitch = document.getElementById("modal-switch");

    var CIRC = 2 * Math.PI * 88;
    ring.style.strokeDasharray = CIRC + " " + CIRC;

    /* ---------- 今日计数 ---------- */
    var COUNT_KEY = "yuwen.tomato.v1";

    function todayStr() {
      var d = new Date();
      return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate();
    }

    function readCount() {
      try {
        var obj = JSON.parse(localStorage.getItem(COUNT_KEY) || "{}");
        if (!obj || obj.date !== todayStr()) return 0;
        return Number(obj.count) || 0;
      } catch (err) {
        return 0;
      }
    }

    function addCount() {
      var n = readCount() + 1;
      try {
        localStorage.setItem(COUNT_KEY, JSON.stringify({ date: todayStr(), count: n }));
      } catch (err) {
        return;
      }
      renderCount();
    }

    function renderCount() {
      if (todayOut) todayOut.textContent = readCount();
    }

    /* ---------- 渲染 ---------- */
    function fmt(ms) {
      var s = Math.max(0, Math.ceil(ms / 1000));
      var m = Math.floor(s / 60);
      var ss = s % 60;
      return (m < 10 ? "0" : "") + m + ":" + (ss < 10 ? "0" : "") + ss;
    }

    function render() {
      var text = fmt(state.remainMs);
      if (timeText) timeText.textContent = text;
      if (timeMode) timeMode.textContent = state.mode === "focus" ? "专注" : "休息";
      var pct = state.totalMs > 0 ? state.remainMs / state.totalMs : 0;
      ring.style.strokeDashoffset = (CIRC * (1 - pct)).toFixed(1);
      ring.style.stroke = state.mode === "focus" ? "var(--zhu)" : "var(--zhu-green)";
      if (minuteVal) {
        minuteVal.textContent = Math.round(state.totalMs / 60000) + " 分钟";
      }
      if (btnStart) {
        btnStart.textContent = state.running
          ? "进行中"
          : state.remainMs < state.totalMs
            ? "继续"
            : "开始";
        btnStart.disabled = state.running;
      }
      if (btnPause) btnPause.disabled = !state.running;
      if (btnMinus) btnMinus.disabled = state.running;
      if (btnPlus) btnPlus.disabled = state.running;
      if (state.running) {
        document.title = text + (state.mode === "focus" ? " 专注中" : " 休息中");
      }
    }

    /* ---------- 提示音 ---------- */
    var audioCtx = null;

    function unlockAudio() {
      if (audioCtx) return;
      try {
        var AC = window.AudioContext || window.webkitAudioContext;
        if (AC) audioCtx = new AC();
      } catch (err) {
        audioCtx = null;
      }
    }

    function beep(delay, freq) {
      if (!audioCtx) return;
      setTimeout(function () {
        try {
          var osc = audioCtx.createOscillator();
          var gain = audioCtx.createGain();
          osc.type = "sine";
          osc.frequency.value = freq || 740;
          gain.gain.value = 0.0001;
          osc.connect(gain);
          gain.connect(audioCtx.destination);
          var t = audioCtx.currentTime;
          gain.gain.exponentialRampToValueAtTime(0.28, t + 0.04);
          gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.5);
          osc.start(t);
          osc.stop(t + 0.55);
        } catch (err) {
          /* 声音不可用不影响弹窗提醒 */
        }
      }, delay);
    }

    function chime() {
      beep(0, 780);
      beep(600, 780);
      beep(1200, 990);
    }

    /* ---------- 计时 ---------- */
    function tick() {
      var left = state.endAt - Date.now();
      state.remainMs = Math.max(0, left);
      render();
      if (left <= 0) finish();
    }

    function start() {
      if (state.running) return;
      if (state.remainMs <= 0) {
        state.remainMs = state.totalMs;
      }
      unlockAudio();
      if (audioCtx && audioCtx.state === "suspended") {
        audioCtx.resume().catch(function () {});
      }
      state.running = true;
      state.endAt = Date.now() + state.remainMs;
      clearInterval(state.interval);
      state.interval = setInterval(tick, 250);
      render();
    }

    function pause() {
      if (!state.running) return;
      state.running = false;
      state.remainMs = Math.max(0, state.endAt - Date.now());
      clearInterval(state.interval);
      state.interval = null;
      document.title = "语文 · 番茄钟";
      render();
    }

    function reset() {
      state.running = false;
      clearInterval(state.interval);
      state.interval = null;
      var mins = state.mins[state.mode];
      state.totalMs = mins * 60000;
      state.remainMs = state.totalMs;
      document.title = "语文 · 番茄钟";
      render();
    }

    function finish() {
      state.running = false;
      clearInterval(state.interval);
      state.interval = null;
      state.remainMs = 0;
      document.title = "语文 · 番茄钟";
      render();
      chime();

      var wasFocus = state.mode === "focus";
      if (wasFocus) addCount();

      if (modalTitle) modalTitle.textContent = wasFocus ? "这一轮专注结束" : "休息结束";
      if (modalText) {
        modalText.textContent = wasFocus
          ? "已记入今日完成数。起身走走，喝口水，再开始下一轮。"
          : "回到桌前，准备下一轮专注。";
      }
      if (modalSwitch) {
        modalSwitch.textContent = wasFocus ? "开始 5 分钟休息" : "开始 25 分钟专注";
      }
      if (modal) modal.hidden = false;
    }

    /* ---------- 事件 ---------- */
    if (btnStart) btnStart.addEventListener("click", start);
    if (btnPause) btnPause.addEventListener("click", pause);
    if (btnReset) btnReset.addEventListener("click", function () { reset(); });

    function setMode(mode) {
      state.mode = mode;
      modeBtns.forEach(function (b) {
        b.setAttribute("aria-pressed", String(b.getAttribute("data-mode") === mode));
      });
      reset();
    }

    modeBtns.forEach(function (b) {
      b.addEventListener("click", function () { setMode(b.getAttribute("data-mode")); });
    });

    function changeMinutes(delta) {
      if (state.running) return;
      var now = Math.round(state.totalMs / 60000);
      var next = Math.min(90, Math.max(1, now + delta));
      state.mins[state.mode] = next;
      state.totalMs = next * 60000;
      state.remainMs = state.totalMs;
      render();
    }

    if (btnMinus) btnMinus.addEventListener("click", function () { changeMinutes(-1); });
    if (btnPlus) btnPlus.addEventListener("click", function () { changeMinutes(1); });

    if (modalClose) {
      modalClose.addEventListener("click", function () { if (modal) modal.hidden = true; });
    }
    if (modalSwitch) {
      modalSwitch.addEventListener("click", function () {
        if (modal) modal.hidden = true;
        setMode(state.mode === "focus" ? "break" : "focus");
        start();
      });
    }
    if (modal) {
      modal.addEventListener("click", function (e) {
        if (e.target === modal) modal.hidden = true;
      });
    }

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && modal && !modal.hidden) modal.hidden = true;
    });

    /* 切到后台再回来，按真实时间校正 */
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden && state.running) tick();
    });

    window.addEventListener("beforeunload", function () {
      clearInterval(state.interval);
    });

    renderCount();
    reset();
  })();
})();
