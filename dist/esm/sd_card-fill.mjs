export const name="sd_card-fill";
export const id="dl_1492936de04058d20833";
export const url=new URL("../icons/files-storage/databases-drives/sd_card/sd_card-fill.svg?v=4731593d72617545c46bfdb41dfc5921be1e7c67579acb87936e7628a8cb60a8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
