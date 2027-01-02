export const name="av1";
export const id="dl_3be2ac14cd16a4322961";
export const url=new URL("../icons/development/code/av1/av1.svg?v=79aed640e7b339fde507d0e7d37e0523f1debe5cfbb3e897d2896920c69ef3eb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
