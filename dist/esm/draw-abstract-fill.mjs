export const name="draw-abstract-fill";
export const id="dl_82f51146753b8e752c09";
export const url=new URL("../icons/drawing-design/drawing-tools/draw-abstract/draw-abstract-fill.svg?v=40f252422bcf6b9181799ab66fcd8449d5644c8e4e9688e7fa9837e9b8f22dd8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
