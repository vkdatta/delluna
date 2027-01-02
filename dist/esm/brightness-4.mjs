export const name="brightness-4";
export const id="dl_e309bed5e6999a0019ac";
export const url=new URL("../icons/ui/display-theme/brightness-4/brightness-4.svg?v=8d6d37194ab87fa2d3fde542cf7848a8d62f776920fc5c0743c54cbe21391833",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
