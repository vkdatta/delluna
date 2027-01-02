export const name="eraser-size-3-fill";
export const id="dl_1198acd425128256dffc";
export const url=new URL("../icons/drawing-design/drawing-tools/eraser-size-3/eraser-size-3-fill.svg?v=4afdf514f6116b7233fa8fa0171f03121da2d842d853d18c1c18b7ca0bf67afc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
