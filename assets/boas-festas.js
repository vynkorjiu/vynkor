const holidayNotice = document.querySelector('.holiday-notice');
const holidayStart = Date.parse('2026-12-07T00:00:00-03:00');
const holidayEnd = Date.parse('2027-01-05T00:00:00-03:00');
function refreshHolidayNotice() {
  if (holidayNotice) holidayNotice.hidden = Date.now() < holidayStart || Date.now() >= holidayEnd;
}
refreshHolidayNotice();
setInterval(refreshHolidayNotice, 30000);
document.addEventListener('visibilitychange', refreshHolidayNotice);
