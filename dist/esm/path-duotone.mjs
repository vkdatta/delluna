export const name="path-duotone";
export const id="dl_f6cdc451fe9148c79066";
export const url=new URL("../icons/shapes/geometry-vector/path/path-duotone.svg?v=973dc0fba7a17598d9347b44d8cec6f74588b1ae24b44a50dc8923016aeee253",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
