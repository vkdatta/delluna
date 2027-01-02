export const name="stylus-brush";
export const id="dl_b7f060cb9e1bc14d9cb4";
export const url=new URL("../icons/drawing-design/drawing-tools/stylus-brush/stylus-brush.svg?v=071e1ef96e248a77751e396d0666a4198be2b3d700ab7fcda388ea58144ef288",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
