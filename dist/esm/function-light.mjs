export const name="function-light";
export const id="dl_6900afb537fb42b0a6b4";
export const url=new URL("../icons/math/operators/function/function-light.svg?v=6c8f53581a8955e39a4c37fd0cf86d73ceae1c88fb55f7d3244efc3c17b889be",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
