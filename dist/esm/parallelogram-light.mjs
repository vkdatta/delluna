export const name="parallelogram-light";
export const id="dl_cd0d7da48cf14c0380a9";
export const url=new URL("../icons/shapes/basic-shapes/parallelogram/parallelogram-light.svg?v=3b42121b6cd1692b6ec9f3d5a2e0aa3dfd8c6d734515871dd724549db28462dc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
