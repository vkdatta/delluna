export const name="number-square-seven-duotone";
export const id="dl_e34acca79e9e4b81aac4";
export const url=new URL("../icons/math/numbers/number-square-seven/number-square-seven-duotone.svg?v=434b677bfd5cfc93ad614a2b3fe2712591f0e5ffac8ebf417fcbb2a4a5d29c6c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
