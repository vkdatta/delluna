export const name="insert-text-fill";
export const id="dl_ef7a4664fbabcf7c0a73";
export const url=new URL("../icons/text-editing/headings-fonts/insert-text/insert-text-fill.svg?v=3500c102636c449ecd098cda38a50d0a8a727ae8de9f0601b4b03c26a635956b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
