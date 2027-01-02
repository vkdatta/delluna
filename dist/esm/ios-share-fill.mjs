export const name="ios-share-fill";
export const id="dl_a363611efecb177ce18a";
export const url=new URL("../icons/mobile/phone/ios-share/ios-share-fill.svg?v=c39460a72a400600bf4df905d635ab7f5cd92ddbbad04be7c66c77512713807d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
