export const name="touch-long";
export const id="dl_db27def9c77c5728d5a1";
export const url=new URL("../icons/mobile/gestures-sensors/touch-long/touch-long.svg?v=ffccdfc6481eb73caa9911c18f24bb8c5ed1d536f0f8246a88b6d9d4013935d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
