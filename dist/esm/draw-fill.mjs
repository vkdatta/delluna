export const name="draw-fill";
export const id="dl_7c3b41320a71399eaaf5";
export const url=new URL("../icons/drawing-design/drawing-tools/draw/draw-fill.svg?v=88bc65df86ae9a07ce8f07e29c1fcf63a1f7dcd9742c029e4aff274b6d614ec9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
