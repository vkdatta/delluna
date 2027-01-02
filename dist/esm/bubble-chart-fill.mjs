export const name="bubble-chart-fill";
export const id="dl_8c9a3d40fb1c63de9b80";
export const url=new URL("../icons/data-charts/charts/bubble-chart/bubble-chart-fill.svg?v=280a3eaf458854902bec02799fb9a2eee9d312a74d1df127ffbdf71342059dec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
