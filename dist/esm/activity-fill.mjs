export const name="activity-fill";
export const id="dl_8c15b8871fbe486ba5c2";
export const url=new URL("../icons/icons/activity/activity-fill.svg?v=5d93cf4e25cb5c617cb0cdac5fac095e2ecc330b98e08320756738fffcf3887b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
