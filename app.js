
(() => {
  "use strict";

  const STORAGE_KEY = "uni_academic_records_v1";

  let records = [];

  try {
    records = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
    if (!Array.isArray(records)) records = [];
  } catch {
    records = [];
  }

  const main = document.querySelector("main");
  if (!main) return;

  const section = document.createElement("section");
  section.id = "academic-manager";
  section.style.cssText = "margin-top:30px;background:#172338;padding:20px;border-radius:18px;border:1px solid #293951;";

  section.innerHTML = `
    <h2 style="margin-top:0">📚 المدير الأكاديمي</h2>
    <p style="color:#a9b8cc">سجل موادك ومحاضراتك وامتحاناتك وتكليفاتك.</p>

    <form id="academic-form" style="display:grid;gap:12px">
      <select id="record-type" required style="padding:13px;border-radius:9px">
        <option value="مادة دراسية">مادة دراسية</option>
        <option value="محاضرة">محاضرة</option>
        <option value="سكشن">سكشن</option>
        <option value="امتحان">امتحان</option>
        <option value="تكليف">تكليف</option>
      </select>

      <input id="record-title" required maxlength="100"
        placeholder="اسم المادة أو الموعد"
        style="padding:13px;border-radius:9px">

      <input id="record-date" type="date"
        style="padding:13px;border-radius:9px">

      <input id="record-time" type="time"
        style="padding:13px;border-radius:9px">

      <textarea id="record-notes" maxlength="1000"
        placeholder="ملاحظات إضافية (اختياري)"
        style="padding:13px;border-radius:9px;min-height:75px"></textarea>

      <button type="submit"
        style="padding:14px;background:#2563eb;color:white;border:0;border-radius:9px;font-weight:bold">
        + حفظ السجل
      </button>
    </form>

    <h3 style="margin-top:25px">📋 سجلاتك الأكاديمية</h3>
    <div id="academic-list"></div>
  `;

  const notice = main.querySelector(".notice");
  if (notice) main.insertBefore(section, notice);
  else main.appendChild(section);

  const form = section.querySelector("#academic-form");
  const list = section.querySelector("#academic-list");

  function save() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(records));
  }

  function render() {
    list.replaceChildren();

    if (!records.length) {
      const empty = document.createElement("p");
      empty.textContent = "لا توجد سجلات حتى الآن. أضف أول سجل من النموذج.";
      empty.style.color = "#a9b8cc";
      list.appendChild(empty);
      return;
    }

    records.forEach(record => {
      const card = document.createElement("article");
      card.style.cssText =
        "background:#0b1220;padding:15px;border-radius:12px;margin:12px 0;border:1px solid #293951";

      const heading = document.createElement("h4");
      heading.textContent = record.title;
      heading.style.margin = "0 0 8px";

      const details = document.createElement("p");
      details.textContent =
        record.type +
        (record.date ? " • " + record.date : "") +
        (record.time ? " • " + record.time : "");
      details.style.color = "#a9b8cc";

      const notes = document.createElement("p");
      notes.textContent = record.notes || "";
      notes.style.color = "#a9b8cc";

      const remove = document.createElement("button");
      remove.type = "button";
      remove.textContent = "حذف السجل";
      remove.style.cssText =
        "padding:9px 13px;background:#991b1b;color:white;border:0;border-radius:8px";

      remove.addEventListener("click", () => {
        if (!confirm("هل تريد حذف هذا السجل؟")) return;
        records = records.filter(item => item.id !== record.id);
        save();
        render();
      });

      card.append(heading, details, notes, remove);
      list.appendChild(card);
    });
  }

  form.addEventListener("submit", event => {
    event.preventDefault();

    const title = section.querySelector("#record-title").value.trim();
    if (!title) return;

    records.push({
      id: Date.now().toString() + Math.random().toString(36).slice(2),
      type: section.querySelector("#record-type").value,
      title,
      date: section.querySelector("#record-date").value,
      time: section.querySelector("#record-time").value,
      notes: section.querySelector("#record-notes").value.trim()
    });

    save();
    form.reset();
    render();
    alert("تم حفظ السجل الأكاديمي على هذا الجهاز.");
  });

  render();
})();
