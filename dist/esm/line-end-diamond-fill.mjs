export const name="line-end-diamond-fill";
export const id="dl_f18c585c200ad2a7a0fa";
export const url=new URL("../icons/shapes/lines-dots-patterns/line-end-diamond/line-end-diamond-fill.svg?v=1bb413b36379a28b0bd0509e22f2eb5c0452a93d1c0c680421f49aaf04e423bb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
