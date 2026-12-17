export const name="code-block-light";
export const id="dl_0c51f857ad934e2c9230";
export const url=new URL("../icons/development/code/code-block/code-block-light.svg?v=a8709d0776974366b72277e2e5cd04ded75f4bcff2c96242f0715486746219b6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
