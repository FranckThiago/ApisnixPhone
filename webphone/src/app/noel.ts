/**
 * Christmas hat on the APISNIX mark (Franck, 21 December 2026), the way VLC does in December.
 * From 1 December to 10 January included, by this computer's date, <html> carries data-apx-noel and
 * styles/noel.css draws the hat over the mark. Outside the season nothing is set: it goes away by itself.
 * Same rule as shared-ui/noel.js in Gestion_CRM-APISNIX: change the dates in both places.
 */
export function noelSeason(date: Date): boolean {
  const day = (date.getMonth() + 1) * 100 + date.getDate();
  return day >= 1201 || day <= 110;
}

/** « Bonne année » takes the date's place from 30 December to 30 January: the year to wish, or null. */
export function newYearToWish(date: Date): number | null {
  const day = (date.getMonth() + 1) * 100 + date.getDate();
  return day >= 1230 ? date.getFullYear() + 1 : day <= 130 ? date.getFullYear() : null;
}

export function startNoel() {
  const update = () => { document.documentElement.toggleAttribute('data-apx-noel', noelSeason(new Date())); };
  update();
  // A page left open overnight follows the date too.
  setInterval(update, 3_600_000);
}
