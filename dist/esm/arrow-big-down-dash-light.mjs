export const name="arrow-big-down-dash-light";
export const id="dl_b1c448c3065e4902b28c";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down-dash/arrow-big-down-dash-light.svg?v=54ab732fdc5854e90e48a899dc0aec45dc8eac17175a0564ef3883b7dc4196fd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
