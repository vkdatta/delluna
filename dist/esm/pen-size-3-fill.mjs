export const name="pen-size-3-fill";
export const id="dl_78aaaf0eb9c94b0c92ba";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-size-3/pen-size-3-fill.svg?v=596df5f6363a2107070843935e0e8925442ca5af69435ee7334f109c948ab75b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
