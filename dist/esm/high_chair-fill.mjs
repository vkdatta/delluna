export const name="high_chair-fill";
export const id="dl_6a84286776c177dfa71d";
export const url=new URL("../icons/smart-home/doors-windows-furniture/high_chair/high_chair-fill.svg?v=333da808de01444471a45ed3de2fa215bcceb7b64d1079e8ca6b576132a5f2ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
