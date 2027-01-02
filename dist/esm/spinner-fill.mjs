export const name="spinner-fill";
export const id="dl_c31228c11ad453073564";
export const url=new URL("../icons/ui/loading-progress/spinner/spinner-fill.svg?v=85ebcaa0348c4d8ee53791de3266f19c091db0760b0378756b685734b0bf3978",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
