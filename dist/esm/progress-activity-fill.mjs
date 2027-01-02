export const name="progress-activity-fill";
export const id="dl_d0bd14af1a5b2b02c36a";
export const url=new URL("../icons/ui/loading-progress/progress-activity/progress-activity-fill.svg?v=0fc920ed839b12c1cd119b787cd91b7953343779d92245989e9847e16a255b52",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
