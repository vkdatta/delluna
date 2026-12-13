export const name="mouse-simple-bold";
export const id="dl_9371cee3bafe4ce1be67";
export const url=new URL("../icons/devices/computers/mouse-simple/mouse-simple-bold.svg?v=807b1875165ae611c48f107bdd163d4c0b849fb8fed3cf51f1dbd3ac6cdac580",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
