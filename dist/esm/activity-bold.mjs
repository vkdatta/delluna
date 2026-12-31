export const name="activity-bold";
export const id="dl_8bc9fd012e8042dd8893";
export const url=new URL("../icons/icons/activity/activity-bold.svg?v=9450130e3fd7c36f4edf558c6594c3dfccfd79fb8c7a7e35ddf39a98b9cf4e17",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
