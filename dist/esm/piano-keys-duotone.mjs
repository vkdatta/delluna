export const name="piano-keys-duotone";
export const id="dl_ad8757a303e44d94956f";
export const url=new URL("../icons/media/music-audio/piano-keys/piano-keys-duotone.svg?v=0be77383cdb3b39d894782b7357813e9c2bda8adc8bf413ad9f784faf04a96d6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
