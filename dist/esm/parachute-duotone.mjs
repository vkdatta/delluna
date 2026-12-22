export const name="parachute-duotone";
export const id="dl_18efc751d8fe4076a7d4";
export const url=new URL("../icons/transport/air-sea/parachute/parachute-duotone.svg?v=f2761759edefd182b6d904a9352a1dc1e625fca5897fcc46ccd2ed202ca484d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
