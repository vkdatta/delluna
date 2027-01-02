export const name="simulation";
export const id="dl_80372ef4c9cfe731973a";
export const url=new URL("../icons/misc/other/simulation/simulation.svg?v=3ed50e6e230001affde0ce3da93f66a8198e4cb6f2ccefced7d2b53bcca71c75",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
