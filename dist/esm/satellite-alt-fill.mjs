export const name="satellite-alt-fill";
export const id="dl_ff613c722bee62b4a8f8";
export const url=new URL("../icons/nature/space-landscape-fire/satellite-alt/satellite-alt-fill.svg?v=274cec9467bf3226753d2a295401d5bc4e03d528e7fa1227e691cd16d62938c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
