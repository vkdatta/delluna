export const name="pickaxe";
export const id="dl_4c0066806a144c98be90";
export const url=new URL("../icons/tools-energy/hand-tools/pickaxe/pickaxe.svg?v=e84f8726ca0c4eb243412e839395e708900da5b2c7423e800b4834de9cd78aff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
