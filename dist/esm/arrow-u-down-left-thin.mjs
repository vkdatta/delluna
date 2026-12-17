export const name="arrow-u-down-left-thin";
export const id="dl_aba4214d431147c8977f";
export const url=new URL("../icons/arrows/straight/arrow-u-down-left/arrow-u-down-left-thin.svg?v=316a9d067938737034fbc41117a9b63b83e3291326f86b1a115be4bcacb4b797",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
