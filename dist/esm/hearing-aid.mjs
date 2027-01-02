export const name="hearing-aid";
export const id="dl_c96b75a9c22db3b25f68";
export const url=new URL("../icons/media/audio-devices-volume/hearing-aid/hearing-aid.svg?v=f72d61a21ac524294c27cba8c17208881ed9ffe9ca857db6d0b83863e9383427",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
