export const name="pending-fill";
export const id="dl_9778d0cd3379a811ab30";
export const url=new URL("../icons/ui/loading-progress/pending/pending-fill.svg?v=cac0ab5b9c1220d448c2d84566c89f55fb7603988fd0e277c5464c401ae7398d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
