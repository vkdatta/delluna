export const name="high-definition-light";
export const id="dl_8b2fbe0ed5ec40328ffa";
export const url=new URL("../icons/media/video-resolution/high-definition/high-definition-light.svg?v=e7b084f19479a08b2df04d6b11364aa97b0a0c6c208156ae1cfebfc9fb5e4c43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
