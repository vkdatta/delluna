export const name="sports-baseball-fill";
export const id="dl_603600c95f5dfda877c2";
export const url=new URL("../icons/leisure/sports/sports-baseball/sports-baseball-fill.svg?v=599465acbf4b3f9ce4b7c82ca02a59b6da8a72c520cd03d79e15020c0a423e10",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
