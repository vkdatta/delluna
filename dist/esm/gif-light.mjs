export const name="gif-light";
export const id="dl_435b87d7db334be896e7";
export const url=new URL("../icons/media/video-cinema/gif/gif-light.svg?v=2e20f4d07e4d720b23441192a4c2aa22ec536959aaa1542980747bd8f2544b03",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
