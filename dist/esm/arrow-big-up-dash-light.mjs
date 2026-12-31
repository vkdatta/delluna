export const name="arrow-big-up-dash-light";
export const id="dl_b878db8005ae46a6a602";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-up-dash/arrow-big-up-dash-light.svg?v=8e5d5150e1e9aaf85bf87efd398ea38babbc67146fb244041b50ac0d460a7d31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
