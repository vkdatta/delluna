export const name="monitoring";
export const id="dl_64c317eff40251433ef9";
export const url=new URL("../icons/data-charts/charts/monitoring/monitoring.svg?v=ace0be6fca20b5dde3a94bbe59f70d72d7bc0493fd64bfeac66b525e14f824b2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
