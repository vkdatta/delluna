export const name="clarify-fill";
export const id="dl_af342fbd509162bd8c42";
export const url=new URL("../icons/ui/status-alerts/clarify/clarify-fill.svg?v=b78da7f7995d1b94dd0ef3a7fecbe3fadc8e978af2e6d3b44aa9755af224677f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
