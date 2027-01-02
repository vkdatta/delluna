export const name="host";
export const id="dl_d6b429c6b34092de0774";
export const url=new URL("../icons/development/code/host/host.svg?v=fc077488b9f4914195eecb7637572192f0b306aecbb79eda1dcfb8f682bf97db",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
