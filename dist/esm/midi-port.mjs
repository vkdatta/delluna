export const name="midi-port";
export const id="dl_8f40e32aa2b9418e8717";
export const url=new URL("../icons/devices/hardware-components/midi-port/midi-port.svg?v=4bdf6a0010002eb9f2e47bedf2c12558b4f8c72a3e4123eae2e44c7c845494a0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
