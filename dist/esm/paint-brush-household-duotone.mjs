export const name="paint-brush-household-duotone";
export const id="dl_a49556c6e0ea4723ae23";
export const url=new URL("../icons/drawing-design/drawing-tools/paint-brush-household/paint-brush-household-duotone.svg?v=6c3e3acaebd0093cd887f548276939303b5dba5d8582c0e89a69cd51bfafbced",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
