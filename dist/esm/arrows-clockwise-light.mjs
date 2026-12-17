export const name="arrows-clockwise-light";
export const id="dl_0bae66c1f61e4b24957a";
export const url=new URL("../icons/arrows/swap-sync/arrows-clockwise/arrows-clockwise-light.svg?v=46a045b04fdd2948cd0c16309ce2f50278e581b8747ee86ce9d87dc2b5fc02ce",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
