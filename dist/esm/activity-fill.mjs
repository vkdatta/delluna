export const name="activity-fill";
export const id="dl_8c15b8871fbe486ba5c2";
export const url=new URL("../icons/icons/activity/activity-fill.svg?v=3101188601cfbead8d7979e656db0fe74b82f6c4c3b611fcee8c43b577189c42",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
