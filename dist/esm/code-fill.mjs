export const name="code-fill";
export const id="dl_f2c5d301857c4d88b848";
export const url=new URL("../icons/development/code/code/code-fill.svg?v=51cc35968a2f0960da2d7555e5b80925a0fcece8b277f816f549211482da10cb",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
