export const name="cell-tower-fill";
export const id="dl_2d2505035b1a883a212f";
export const url=new URL("../icons/mobile/cellular-signal/cell-tower/cell-tower-fill.svg?v=16f55dbc7f9b83922f68047532e3b54895cb3eade96a8bf10dcc4671d963b04c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
