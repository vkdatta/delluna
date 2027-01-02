export const name="pen-size-1-fill";
export const id="dl_55d774e90b523a4390c5";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-size-1/pen-size-1-fill.svg?v=aa5490369ddc881df21a7d9168bc0eb5809e6b230ba0a70b21a19971a312a668",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
