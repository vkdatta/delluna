export const name="tools-power-drill";
export const id="dl_ecc55ce5673a9896c864";
export const url=new URL("../icons/tools-energy/hand-tools/tools-power-drill/tools-power-drill.svg?v=4e08a2c298ddb9974a14dcc5bddf7bdb9c4df2f2c970f08db2ec9552d5a7868b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
