export const name="torus";
export const id="dl_bd6e69b0722942928ce8";
export const url=new URL("../icons/math/functions-calculus/torus/torus.svg?v=d0b30a5822278ace79adf956877f152db99767a4638b5396c4aa7ea06f79996e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
