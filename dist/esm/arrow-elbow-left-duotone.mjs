export const name="arrow-elbow-left-duotone";
export const id="dl_419cf4fc84c74f3a801b";
export const url=new URL("../icons/arrows/straight/arrow-elbow-left/arrow-elbow-left-duotone.svg?v=75b5273be0b2477002481c9df730b960c936e8dc505caf0d99ab7970ac2e522c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
