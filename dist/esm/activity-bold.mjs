export const name="activity-bold";
export const id="dl_8bc9fd012e8042dd8893";
export const url=new URL("../icons/icons/activity/activity-bold.svg?v=923eb929eb66c5b0d7cd428df216c1e6d41d91019dd28adb61c799f093c67d3b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
