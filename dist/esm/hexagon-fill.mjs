export const name="hexagon-fill";
export const id="dl_87992386f1f142139aea";
export const url=new URL("../icons/shapes/basic-shapes/hexagon/hexagon-fill.svg?v=750b85cbc3245bfb5c176fb7ec24bfb5a941f230d30ceec2ec37a069cf519982",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
