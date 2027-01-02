export const name="script-fill";
export const id="dl_4cf670d69b280432f047";
export const url=new URL("../icons/development/code/script/script-fill.svg?v=07f4195869d16f1ca937e9c30572ca7988361b27b08fb4d1039c3bcd2b93c4a3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
