export const name="sd-card";
export const id="dl_07ef8964ee80d079f3ac";
export const url=new URL("../icons/files-storage/databases-drives/sd-card/sd-card.svg?v=d3975859a02c2df92c2da02315899845e2ceeae4a045729b20981128332d26f3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
