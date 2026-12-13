export const name="rotate-ccw-square";
export const id="dl_f709b3327c2749fc82e8";
export const url=new URL("../icons/arrows/swap-sync/rotate-ccw-square/rotate-ccw-square.svg?v=efb59ae8d3cabe4d011a63c7dabafbb2bea85367fdb97a3f213495caaa35f393",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
