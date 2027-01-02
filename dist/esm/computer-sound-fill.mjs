export const name="computer-sound-fill";
export const id="dl_02b2849ded75ea048b4c";
export const url=new URL("../icons/devices/computers/computer-sound/computer-sound-fill.svg?v=e97837b0abe0c7edddcadb778fec8a55333e3b3eb2b294a71d9d465c5b7b2f0d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
