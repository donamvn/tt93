(function () {
  const D = window.TT93_DATA;
  let currentLevel = "mamnon";
  let currentCase = "th1";
  let searchIndex = [];

  function normalizeVi(str) {
    if (!str) return "";
    return str
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/đ/g, "d")
      .replace(/\s+/g, " ")
      .trim();
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function switchTab(tabId) {
    document.querySelectorAll(".tab-panel").forEach((el) => {
      el.classList.toggle("active", el.id === tabId);
    });
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.classList.toggle("active", btn.dataset.target === tabId);
    });
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  // 1. CÔNG CỤ TỰ XÁC ĐỊNH (WIZARD)
  function renderTh1SubChecklist() {
    const box = document.getElementById("th1DetailBox");
    if (currentCase !== "th1") {
      box.classList.add("hidden");
      return;
    }
    box.classList.remove("hidden");
    const cfg = D.th1EvaluationByLevel[currentLevel];

    box.innerHTML = `
      <h3>3️⃣ Đối chiếu điều kiện giữ hạng cao (${escapeHtml(cfg.levelName)})</h3>
      <p class="muted" style="margin-bottom:10px;">Đối tượng: <strong>${escapeHtml(cfg.groupCodes)}</strong>. Tích chọn các mục thầy/cô đáp ứng:</p>

      <label class="check-row" id="rowTalentExempt">
        <input type="checkbox" id="cbTalentExempt" />
        <div class="check-row-text">
          <strong>🌟 Thuộc diện thu hút SV tốt nghiệp xuất sắc / cán bộ khoa học trẻ / nhân tài (Điểm b)</strong>
          <div class="muted">Nếu được tuyển dụng/tiếp nhận theo chính sách thu hút nhân tài của Trung ương hoặc địa phương → Không phải bổ nhiệm lại!</div>
        </div>
      </label>

      <div id="th1NormalChecks">
        ${
          cfg.requires9YearsBHXH
            ? `<label class="check-row checked">
                <input type="checkbox" id="cb9Years" checked />
                <div class="check-row-text">
                  <strong>⏱️ Đủ 09 năm giảng dạy có đóng BHXH bắt buộc trở lên</strong>
                  <div class="muted">${escapeHtml(cfg.bhxhNote)}</div>
                </div>
              </label>`
            : `<div class="res-kv" style="margin-bottom:8px;background:#eff6ff;border:1px solid #bfdbfe;">
                ℹ️ <strong>Về thời gian BHXH:</strong> ${escapeHtml(cfg.bhxhNote)}
              </div>`
        }

        <label class="check-row checked">
          <input type="checkbox" id="cbStandard" checked />
          <div class="check-row-text">
            <strong>🎓 Đạt chuẩn đạo đức, trình độ đào tạo, bồi dưỡng & năng lực chuyên môn</strong>
            <div class="muted">${escapeHtml(cfg.standardRef)}</div>
          </div>
        </label>

        <label class="check-row checked">
          <input type="checkbox" id="cbTask1" checked />
          <div class="check-row-text">
            <strong>📌 Đã thực hiện ≥ 01 nhiệm vụ thuộc NHÓM NHIỆM VỤ THỨ NHẤT (năm học 2024–2025 và 2025–2026)</strong>
            <ul class="task-sublist">
              ${cfg.taskGroup1.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
        </label>

        <label class="check-row checked">
          <input type="checkbox" id="cbTask2" checked />
          <div class="check-row-text">
            <strong>📌 Đã thực hiện ≥ 01 nhiệm vụ thuộc NHÓM NHIỆM VỤ THỨ HAI (năm học 2024–2025 và 2025–2026)</strong>
            <ul class="task-sublist">
              ${cfg.taskGroup2.map((t) => `<li>${escapeHtml(t)}</li>`).join("")}
            </ul>
          </div>
        </label>

        <label class="check-row checked">
          <input type="checkbox" id="cbRating2Y" checked />
          <div class="check-row-text">
            <strong>🏅 Xếp loại Hoàn thành tốt nhiệm vụ trở lên trong cả 02 năm học (2024–2025 & 2025–2026)</strong>
          </div>
        </label>

        <label class="check-row">
          <input type="checkbox" id="cbLaterPromoted" />
          <div class="check-row-text">
            <strong>🚀 Sau khi được bổ nhiệm hạng cao đó, đã trúng tuyển một kỳ thi/xét thăng hạng hợp lệ (Điểm k)</strong>
          </div>
        </label>
      </div>
    `;

    box.querySelectorAll("input[type='checkbox']").forEach((cb) => {
      cb.addEventListener("change", () => {
        box.querySelectorAll(".check-row").forEach((r) => {
          r.classList.toggle("checked", r.querySelector("input").checked);
        });
        const exempt = document.getElementById("cbTalentExempt")?.checked;
        document.getElementById("th1NormalChecks").classList.toggle("hidden", !!exempt);
        evaluateWizard();
      });
    });
  }

  function evaluateWizard() {
    const resCard = document.getElementById("wizardResultCard");
    const cfg = D.th1EvaluationByLevel[currentLevel];

    if (currentCase === "th1") {
      const exempt = document.getElementById("cbTalentExempt")?.checked;
      if (exempt) {
        resCard.className = "result-card pass";
        resCard.innerHTML = `
          <span class="res-badge">Miễn bổ nhiệm lại • Điểm b Khoản 1 Điều 5</span>
          <h3>✅ Giữ nguyên hạng cao đã được bổ nhiệm (Diện chính sách thu hút / trọng dụng nhân tài)</h3>
          <div class="res-kv">
            <strong>Căn cứ pháp lý:</strong> Đoạn 2 điểm b khoản 6 Điều 15 (bổ sung bởi Khoản 1 Điều 5 Thông tư 93/2026/TT-BGDĐT).<br/>
            <strong>Kết quả:</strong> Thầy/cô <strong>không thuộc diện phải bổ nhiệm lại hạng và xếp lại lương</strong>; được giữ nguyên quyền lợi hạng cao hiện hưởng.
          </div>
        `;
        return;
      }

      const ok9Y = cfg.requires9YearsBHXH ? document.getElementById("cb9Years")?.checked : true;
      const okStd = document.getElementById("cbStandard")?.checked;
      const okT1 = document.getElementById("cbTask1")?.checked;
      const okT2 = document.getElementById("cbTask2")?.checked;
      const okRate = document.getElementById("cbRating2Y")?.checked;
      const laterPromoted = document.getElementById("cbLaterPromoted")?.checked;

      const allPass = ok9Y && okStd && okT1 && okT2 && okRate;

      if (allPass) {
        resCard.className = "result-card pass";
        resCard.innerHTML = `
          <span class="res-badge">Thuộc TRƯỜNG HỢP 1 • Đủ điều kiện giữ hạng cao</span>
          <h3>✅ Được bổ nhiệm lại vào ${escapeHtml(cfg.passResult.rank)} (Mã số: <code>${escapeHtml(cfg.passResult.newCode)}</code>)</h3>
          <div class="res-kv">
            <strong>• Chế độ lương:</strong> ${escapeHtml(cfg.passResult.salary)}<br/>
            <strong>• Cơ cấu hạng:</strong> Không phụ thuộc tỷ lệ cơ cấu hạng của trường/địa phương (Điểm l).<br/>
            ${
              laterPromoted
                ? `<strong>• Quyền lợi cộng thêm (Điểm k):</strong> Do thầy/cô đã trúng tuyển kỳ thi/xét thăng hạng sau đó nên được bổ nhiệm lên <strong>hạng cao hơn liền kề</strong> và chuyển xếp lương theo TT 02/2007/TT-BNV!<br/>`
                : ""
            }
            <strong>• Việc cần chuẩn bị trước 31/12/2026:</strong> Cung cấp minh chứng (i1–i4: quyết định phân công, giấy chứng nhận/khen thưởng, tài liệu/bài giảng được duyệt...) của 02 nhóm nhiệm vụ năm học 2024–2025 & 2025–2026 cho Hội đồng tư vấn nhà trường.
          </div>
        `;
      } else {
        let missing = [];
        if (!ok9Y) missing.push("Chưa đủ 09 năm giảng dạy có đóng BHXH bắt buộc (không tính tập sự)");
        if (!okStd) missing.push("Chưa đáp ứng đủ chuẩn trình độ/bồi dưỡng/năng lực của hạng cao");
        if (!okT1) missing.push("Thiếu minh chứng Nhóm nhiệm vụ thứ nhất (2024–2025, 2025–2026)");
        if (!okT2) missing.push("Thiếu minh chứng Nhóm nhiệm vụ thứ hai (2024–2025, 2025–2026)");
        if (!okRate) missing.push("Chưa đạt Hoàn thành tốt nhiệm vụ cả 2 năm học 2024–2025 & 2025–2026");

        resCard.className = "result-card adjust";
        resCard.innerHTML = `
          <span class="res-badge">Thuộc TRƯỜNG HỢP 1 • Bổ nhiệm hạng liền kề & Bảo lưu lương</span>
          <h3>⚠️ Bổ nhiệm vào ${escapeHtml(cfg.failResult.rank)} (Mã số: <code>${escapeHtml(cfg.failResult.newCode)}</code>) — KHÔNG BỊ GIẢM LƯƠNG</h3>
          <div class="res-kv">
            <strong>• Lý do chưa giữ được hạng cao:</strong> ${missing.map(escapeHtml).join("; ")}.<br/>
            <strong>• Bảo vệ tiền lương tối đa:</strong> ${escapeHtml(cfg.failResult.salary)}<br/>
            ${
              laterPromoted
                ? `<strong>• Lưu ý đặc biệt (Điểm k):</strong> Vì thầy/cô đã trúng tuyển kỳ thi/xét thăng hạng sau thời điểm bổ nhiệm ban đầu, thầy/cô sẽ được <strong>bổ nhiệm lên hạng cao hơn liền kề</strong> so với hạng ${escapeHtml(cfg.failResult.rank)} (tức là vẫn đạt hạng cao)!`
                : ""
            }
          </div>
        `;
      }
      return;
    }

    if (currentCase === "th2") {
      resCard.className = "result-card pass";
      resCard.innerHTML = `
        <span class="res-badge">Thuộc TRƯỜNG HỢP 2 • Khoản 2 Điều 5 TT93</span>
        <h3>✅ Được khôi phục, bổ nhiệm lại vào đúng Hạng I hoặc Hạng II tương ứng!</h3>
        <div class="res-kv">
          <strong>• Căn cứ:</strong> Khoản 2 Điều 5 TT93 (bổ sung Khoản 7 Điều 15 TT 31/2026/TT-BGDĐT).<br/>
          <strong>• Không bị khống chế cơ cấu:</strong> Bổ nhiệm lại ngay không phụ thuộc tỷ lệ cơ cấu hạng của địa phương.<br/>
          <strong>• Khôi phục mốc thời gian & tiền lương:</strong> Quyết định mới thay thế quyết định cũ; <strong>thời điểm bổ nhiệm lại và hưởng lương Hạng I / Hạng II được tính lùi về kể từ ngày ban hành quyết định bổ nhiệm hạng thấp trước đó!</strong><br/>
          <strong>• Thời hạn hoàn thành:</strong> Trước ngày 31/12/2026.
        </div>
      `;
      return;
    }

    if (currentCase === "th3") {
      resCard.className = "result-card pass";
      resCard.innerHTML = `
        <span class="res-badge">Thuộc TRƯỜNG HỢP 3 • Khoản 3 Điều 5 TT93</span>
        <h3>✅ Được bổ nhiệm sang hạng CDNN mới tương ứng với hạng đang giữ</h3>
        <div class="res-kv">
          <strong>• Căn cứ:</strong> Khoản 3 Điều 5 TT93 (bổ sung Khoản 8 Điều 15 TT 31/2026/TT-BGDĐT).<br/>
          <strong>• Nguyên tắc chuyển:</strong> Đang giữ Hạng II (mã cũ) → Bổ nhiệm Hạng II (mã mới); Đang giữ Hạng III (mã cũ) → Bổ nhiệm Hạng III (mã mới). Không bổ nhiệm vượt vào hạng cao hơn.<br/>
          <strong>• Cơ cấu hạng:</strong> Không phụ thuộc vào cơ cấu hạng chức danh của đơn vị; hoàn thành trước 31/12/2026.
        </div>
      `;
      return;
    }

    if (currentCase === "unchanged") {
      resCard.className = "result-card neutral";
      resCard.innerHTML = `
        <span class="res-badge">Khoản 4 Điều 7 TT93 & Công văn 8830/BGDĐT</span>
        <h3>ℹ️ Giữ nguyên hạng hiện tại — KHÔNG CẦN ban hành quyết định bổ nhiệm thay thế</h3>
        <div class="res-kv">
          <strong>• Quy định giảm thủ tục hành chính:</strong> Theo Khoản 4 Điều 7 TT93 và Công văn 8830/BGDĐT-NGCBQLGD (07/12/2026), nhà giáo không thay đổi mã số hạng của chức danh đã bổ nhiệm (hoặc đã trúng tuyển thăng hạng đúng quy định) thì <strong>giữ nguyên, không phải làm lại hồ sơ hay ban hành quyết định thay thế</strong>.<br/>
          <strong>• Bước tiếp theo:</strong> Khi phê duyệt vị trí việc làm theo Nghị định 232/2026/NĐ-CP, thầy/cô sẽ được chuyển thẳng sang bậc nghề nghiệp của vị trí việc làm.
        </div>
      `;
      return;
    }

    resCard.className = "result-card neutral";
    resCard.innerHTML = `
      <span class="res-badge">Không thuộc diện chuyển tiếp TT93 • Khoản 5 Điều 7</span>
      <h3>ℹ️ Thực hiện theo quy định về xét thăng hạng chức danh nghề nghiệp</h3>
      <div class="res-kv">
        <strong>• Giải thích:</strong> Thông tư 93 không phải là quy định xét thăng hạng từ Hạng III lên Hạng II cho người chưa từng giữ hạng cao.<br/>
        <strong>• Cơ hội thăng hạng (Khoản 5 Điều 7):</strong> Nếu địa phương đang tiếp tục rà soát, tiếp nhận hồ sơ xét thăng hạng theo Đề án, Kế hoạch phê duyệt trước ngày 30/6/2026 và nhà trường còn chỉ tiêu vị trí việc làm phù hợp, thầy/cô được đăng ký dự xét thăng hạng theo quy định!
      </div>
    `;
  }

  function initWizard() {
    const lvlGroup = document.getElementById("wizLevelGroup");
    lvlGroup.addEventListener("click", (e) => {
      const btn = e.target.closest(".level-chip");
      if (!btn) return;
      currentLevel = btn.dataset.level;
      lvlGroup.querySelectorAll(".level-chip").forEach((b) =>
        b.classList.toggle("active", b === btn)
      );
      renderTh1SubChecklist();
      evaluateWizard();
    });

    const scGroup = document.getElementById("wizScenarioGroup");
    scGroup.addEventListener("change", (e) => {
      if (e.target.name !== "wizCase") return;
      currentCase = e.target.value;
      scGroup.querySelectorAll(".radio-card").forEach((card) => {
        card.classList.toggle("selected", card.querySelector("input").checked);
      });
      renderTh1SubChecklist();
      evaluateWizard();
    });

    renderTh1SubChecklist();
    evaluateWizard();
  }

  // 2. RENDER TAB 3 TRƯỜNG HỢP & TÌNH HUỐNG
  function initCasesTab() {
    document.getElementById("highlightsGrid").innerHTML = D.coreHighlights
      .map(
        (h) => `
      <div class="hl-card">
        <span class="hl-icon">${h.icon}</span>
        <div>
          <strong>${escapeHtml(h.title)}</strong>
          <p>${escapeHtml(h.desc)}</p>
        </div>
      </div>`
      )
      .join("");

    document.getElementById("threeCasesContainer").innerHTML = D.threeCases
      .map(
        (c) => `
      <article class="card">
        <div class="case-header-bar">
          <span class="case-pill">${escapeHtml(c.badge)}</span>
          <span class="case-clause">${escapeHtml(c.clause)}</span>
        </div>
        <h3>${escapeHtml(c.shortTitle)}</h3>
        <p><strong>📅 Mốc thời gian:</strong> ${escapeHtml(c.period)}</p>
        <p><strong>👥 Đối tượng:</strong> ${escapeHtml(c.targetDesc)}</p>
        ${
          c.subGroups.length
            ? `<div class="subgroup-grid">
                ${c.subGroups
                  .map(
                    (sg) =>
                      `<div class="subgroup-item"><strong>Điểm ${escapeHtml(sg.code)} (${escapeHtml(sg.level)}):</strong> ${escapeHtml(sg.desc)}</div>`
                  )
                  .join("")}
              </div>`
            : ""
        }
        <p class="muted"><strong>Lưu ý / Ngoại lệ:</strong> ${escapeHtml(c.exemptions)}</p>
        <p style="margin-bottom:4px;margin-top:8px;"><strong>Ví dụ thực tế:</strong></p>
        <ul class="bullet-list">
          ${c.examples.map((ex) => `<li>${escapeHtml(ex)}</li>`).join("")}
        </ul>
        <div class="outcome-box"><strong>✅ Kết quả xử lý:</strong> ${escapeHtml(c.outcome)}</div>
      </article>`
      )
      .join("");

    function renderScenarios(filter) {
      const filtered = D.quickScenarios.filter((s) => {
        if (filter === "all") return true;
        if (filter === "other") return !s.caseTag.startsWith("TH");
        return s.caseTag.startsWith(filter);
      });

      document.getElementById("quickScenariosList").innerHTML = filtered
        .map(
          (s) => `
        <div class="scenario-item">
          <div class="sc-top">
            <span class="sc-level">🏫 ${escapeHtml(s.level)}</span>
            <span class="sc-tag ${s.status}">${escapeHtml(s.caseTag)}</span>
          </div>
          <strong>${escapeHtml(s.situation)}</strong>
          <p class="muted" style="margin-top:4px;color:#0f172a;">👉 <strong>Kết quả:</strong> ${escapeHtml(s.result)}</p>
        </div>`
        )
        .join("");
    }

    document.getElementById("scenarioFilterBar").addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-pill");
      if (!btn) return;
      document
        .querySelectorAll("#scenarioFilterBar .filter-pill")
        .forEach((b) => b.classList.toggle("active", b === btn));
      renderScenarios(btn.dataset.filter);
    });
    renderScenarios("all");
  }

  // 3. RENDER TAB MÃ CDNN & LƯƠNG
  function initSalaryTab() {
    document.getElementById("cdnnTableWrap").innerHTML = `
      <table class="data-table">
        <thead>
          <tr>
            <th>Cấp học</th>
            <th>Hạng CDNN</th>
            <th>Mã số cũ</th>
            <th>Mã số mới (TT93)</th>
            <th>Ghi chú điều kiện & xếp lương</th>
          </tr>
        </thead>
        <tbody>
          ${D.cdnnCodes
            .map(
              (r) => `
            <tr>
              <td><strong>${escapeHtml(r.level)}</strong></td>
              <td>${escapeHtml(r.rank)}</td>
              <td><code>${escapeHtml(r.oldCode)}</code></td>
              <td><code>${escapeHtml(r.newCode)}</code></td>
              <td>${escapeHtml(r.note)}</td>
            </tr>`
            )
            .join("")}
        </tbody>
      </table>
    `;
  }

  // 4. RENDER TAB QUY TRÌNH & MINH CHỨNG
  function initProcessTab() {
    document.getElementById("evidencesList").innerHTML = D.evidences
      .map(
        (ev) => `
      <div class="timeline-step">
        <strong>Điểm ${escapeHtml(ev.code)} — ${escapeHtml(ev.title)}</strong>
        <p>${escapeHtml(ev.detail)}</p>
      </div>`
      )
      .join("");

    document.getElementById("workflowList").innerHTML = D.workflowSteps
      .map(
        (w) => `
      <div class="timeline-step">
        <strong>${escapeHtml(w.step)} (${escapeHtml(w.actor)})</strong>
        <p>${escapeHtml(w.desc)}</p>
      </div>`
      )
      .join("");
  }

  // 5. RENDER TAB TOÀN VĂN & PDF
  function initFulltextTab() {
    document.getElementById("relatedDocsList").innerHTML = D.meta.relatedDocs
      .map(
        (doc) => `
      <div class="timeline-step">
        <strong>${escapeHtml(doc.code)} (${escapeHtml(doc.date)} • ${escapeHtml(doc.agency)})</strong>
        <p>${escapeHtml(doc.summary)}</p>
      </div>`
      )
      .join("");

    document.getElementById("fullArticlesList").innerHTML = D.fullArticles
      .map(
        (a, idx) => `
      <details class="article-accordion" ${idx === 4 ? "open" : ""}>
        <summary>📌 ${escapeHtml(a.article)} <span class="muted" style="display:block;font-weight:500;">${escapeHtml(a.chapter)}</span></summary>
        <div class="article-body">${escapeHtml(a.content)}</div>
      </details>`
      )
      .join("");
  }

  // 6. TÌM KIẾM TỨC THÌ (CÓ DẤU & KHÔNG DẤU)
  function buildSearchIndex() {
    const idx = [];
    const add = (badge, title, body, tab) => {
      idx.push({
        badge,
        title,
        body,
        tab,
        norm: normalizeVi(`${badge} ${title} ${body}`)
      });
    };

    D.threeCases.forEach((c) => {
      add(
        c.badge,
        `${c.shortTitle} (${c.clause})`,
        `Thời gian: ${c.period}. ${c.targetDesc} ${c.subGroups.map((g) => `${g.code}: ${g.desc}`).join(" ")} Kết quả: ${c.outcome}`,
        "tab-cases"
      );
    });

    Object.values(D.th1EvaluationByLevel).forEach((lvl) => {
      add(
        "Điều kiện TH1",
        lvl.levelName,
        `${lvl.bhxhNote} ${lvl.standardRef} Nhiệm vụ 1: ${lvl.taskGroup1.join("; ")}. Nhiệm vụ 2: ${lvl.taskGroup2.join("; ")}. Đạt: ${lvl.passResult.rank} (${lvl.passResult.newCode}). Chưa đạt: ${lvl.failResult.rank} (${lvl.failResult.newCode}) - ${lvl.failResult.salary}`,
        "tab-wizard"
      );
    });

    D.quickScenarios.forEach((s) => {
      add(`Tình huống • ${s.caseTag}`, s.situation, s.result, "tab-cases");
    });

    D.cdnnCodes.forEach((c) => {
      add(
        "Mã số CDNN",
        `${c.level} - ${c.rank}: ${c.oldCode} → ${c.newCode}`,
        c.note,
        "tab-salary"
      );
    });

    D.evidences.forEach((ev) => {
      add("Minh chứng TH1", `Điểm ${ev.code}: ${ev.title}`, ev.detail, "tab-process");
    });

    D.meta.relatedDocs.forEach((doc) => {
      add("Văn bản hướng dẫn", `${doc.code} (${doc.date})`, doc.summary, "tab-fulltext");
    });

    D.fullArticles.forEach((a) => {
      add("Điều khoản TT93", a.article, `${a.chapter}. ${a.content}`, "tab-fulltext");
    });

    searchIndex = idx;
  }

  function initSearch() {
    const input = document.getElementById("globalSearch");
    const clearBtn = document.getElementById("clearSearchBtn");
    const panel = document.getElementById("searchResultsPanel");
    const list = document.getElementById("searchResultsList");
    const countText = document.getElementById("searchCountText");

    function runSearch(raw) {
      const q = normalizeVi(raw);
      clearBtn.classList.toggle("hidden", !raw.trim());
      if (!q) {
        panel.classList.add("hidden");
        return;
      }

      const tokens = q.split(" ").filter(Boolean);
      const matches = searchIndex.filter((item) =>
        tokens.every((tk) => item.norm.includes(tk))
      );

      panel.classList.remove("hidden");
      countText.textContent = `Tìm thấy ${matches.length} kết quả cho "${raw.trim()}"`;

      if (!matches.length) {
        list.innerHTML = `<div class="card"><p class="muted">Không tìm thấy mục khớp. Gợi ý: <strong>09 năm</strong>, <strong>V.07.04.31</strong>, <strong>cơ cấu hạng</strong>, <strong>bảo lưu</strong>, <strong>8830</strong>, <strong>mầm non</strong>.</p></div>`;
        return;
      }

      list.innerHTML = matches
        .slice(0, 15)
        .map(
          (m) => `
        <div class="result-item" data-tab="${m.tab}">
          <span class="result-badge">${escapeHtml(m.badge)}</span>
          <h4>${escapeHtml(m.title)}</h4>
          <p>${escapeHtml(m.body.length > 200 ? m.body.slice(0, 200) + "..." : m.body)}</p>
        </div>`
        )
        .join("");
    }

    input.addEventListener("input", (e) => runSearch(e.target.value));
    clearBtn.addEventListener("click", () => {
      input.value = "";
      runSearch("");
      input.focus();
    });
    document.getElementById("closeSearchPanel").addEventListener("click", () => {
      panel.classList.add("hidden");
    });
    list.addEventListener("click", (e) => {
      const item = e.target.closest(".result-item");
      if (!item) return;
      panel.classList.add("hidden");
      switchTab(item.dataset.tab);
    });
    document.getElementById("quickTags").addEventListener("click", (e) => {
      const chip = e.target.closest(".tag-chip");
      if (!chip) return;
      input.value = chip.dataset.query;
      runSearch(chip.dataset.query);
    });
  }

  function initBottomNav() {
    document.querySelector(".bottom-nav").addEventListener("click", (e) => {
      const btn = e.target.closest(".nav-item");
      if (!btn) return;
      document.getElementById("searchResultsPanel").classList.add("hidden");
      switchTab(btn.dataset.target);
    });
  }

  document.addEventListener("DOMContentLoaded", () => {
    initWizard();
    initCasesTab();
    initSalaryTab();
    initProcessTab();
    initFulltextTab();
    buildSearchIndex();
    initSearch();
    initBottomNav();
  });
})();
