export const name="assistant-device";
export const id="dl_a9fdc8dc3086b76ce267";
export const url=new URL("../icons/development/ai-robots/assistant-device/assistant-device.svg?v=0aca1bf459b01f216bb17fb48bca5345e6eef5a4a338a54db7b9165d5d282740",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
