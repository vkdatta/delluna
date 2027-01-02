export const name="mic-double-fill";
export const id="dl_518284f8ad276f82a2db";
export const url=new URL("../icons/media/audio-devices-volume/mic-double/mic-double-fill.svg?v=a6ac0d7c3651e2759ad9d12e1b573908227505eddafe8cb0abbf6ac9dd3ec362",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
