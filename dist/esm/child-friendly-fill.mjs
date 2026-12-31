export const name="child-friendly-fill";
export const id="dl_b64394864346141154ab";
export const url=new URL("../icons/people/body-demographics/child-friendly/child-friendly-fill.svg?v=9018b95bd5084df18aa24ce297f4eb932480b4f4f1c26d7a0e4db2353f44e7c4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
