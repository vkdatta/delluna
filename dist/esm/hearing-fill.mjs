export const name="hearing-fill";
export const id="dl_02bc03a13d340b1ba6ba";
export const url=new URL("../icons/media/audio-devices-volume/hearing/hearing-fill.svg?v=2947411729df99693ec7875575259b62f09b19e9c24790e2a5dda51f5d29f445",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
