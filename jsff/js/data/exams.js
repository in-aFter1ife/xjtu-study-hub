/* ============================================================
   历年真题库汇总与严格按年份排序器 (exams.js)
   将 exams_2000_2005 / 2006_2011 / 2013_2019 / 2020_2026 全部试卷
   统一按 sortKey（年份升序 2000 → 2025/2026）规范化排序
   ============================================================ */
(function () {
  window.JSFF_COURSE = window.JSFF_COURSE || {};
  const list = window.JSFF_COURSE.exams || [];
  list.sort((a, b) => (a.sortKey || a.year || 0) - (b.sortKey || b.year || 0));
  window.JSFF_COURSE.exams = list;
})();
