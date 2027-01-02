export const name="open-jam";
export const id="dl_4bbcd5dfccc1e7ba1f3a";
export const url=new URL("../icons/misc/other/open-jam/open-jam.svg?v=0a6f5e523d9d81491705e68717f9afed2a22bc10fb35f080fd08e5bb899543c2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
