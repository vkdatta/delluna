export const name="leaderboard-fill";
export const id="dl_686ddf059473e97957d8";
export const url=new URL("../icons/data-charts/charts/leaderboard/leaderboard-fill.svg?v=d751aa1675dc71ea106a098af8014e8d388ef77cdc86703799b472274237bce4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
