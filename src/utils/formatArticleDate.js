// '2018-03-23' -> '23 มีนาคม 2561'
export function formatArticleDate(isoDate) {
  return new Date(isoDate).toLocaleDateString('th-TH', { dateStyle: 'long', timeZone: 'UTC' });
}
