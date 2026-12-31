export const name="arrow-big-down-light";
export const id="dl_5e85a1b6eace48efa0ff";
export const url=new URL("../icons/delluna-arrows-6-weights/arrow-big-down/arrow-big-down-light.svg?v=e86a6b6bbf4cab212ae4d15ca4ffe7bc4bdf913dea504e54d84b51f18e8ad8bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
