export const name="pen-size-4-fill";
export const id="dl_15a0b366829746028ea0";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-size-4/pen-size-4-fill.svg?v=30a3251f63914ddc753bb6996adf53e97e82af28c01a1f170c2d85c4e92db6fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
