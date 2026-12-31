export const name="spray-can";
export const id="dl_e1164d5753c34c539db7";
export const url=new URL("../icons/tools-energy/hand-tools/spray-can/spray-can.svg?v=03ea627fcc4754e840dd65b1b4c0cf4a0150289fbbf4f2b0d84d99a11b3d9a78",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
