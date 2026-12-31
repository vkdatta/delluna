export const name="mobile-loupe";
export const id="dl_20eea58dc2b4ce162e4c";
export const url=new URL("../icons/mobile/phone/mobile-loupe/mobile-loupe.svg?v=4cd639e5331c164c4105d18b4e67f882ae1490fe824f899207218e0044b9b1de",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
