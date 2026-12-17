export const name="arrow-elbow-left-fill";
export const id="dl_8d290a6fb8ac4d539423";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left/arrow-elbow-left-fill.svg?v=e40b972d1284d9eb74be611036c245f177410bd3bfd40967fd09e6e971ec364d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
