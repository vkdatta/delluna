export const name="paw-print-fill";
export const id="dl_be5de06b0cf949a2b5c0";
export const url=new URL("../icons/nature/animals-insects/paw-print/paw-print-fill.svg?v=7eafc5e69cf447b8eaa919b7b5c229f92e8901750c65a12ef5bf9d03c4c474db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
