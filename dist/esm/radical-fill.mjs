export const name="radical-fill";
export const id="dl_5f5110cafb524da191d1";
export const url=new URL("../icons/math/functions-calculus/radical/radical-fill.svg?v=ffa82f77741c1ccd9dc93191ba5ed6a45d8a743013c07c376f8e7ba6de22e6d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
