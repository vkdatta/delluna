export const name="bank-fill";
export const id="dl_405aad449f50486f8a02";
export const url=new URL("../icons/maps-places/buildings/bank/bank-fill.svg?v=2c223fc8f62ed7df0f45cdfe47808dda2833a01c23402b134684a3de3857b85f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
