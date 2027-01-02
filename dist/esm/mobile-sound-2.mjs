export const name="mobile-sound-2";
export const id="dl_707419df894c1b8974f2";
export const url=new URL("../icons/mobile/phone/mobile-sound-2/mobile-sound-2.svg?v=4863ba4e30eb4171435e07fa0ad22444186d5603a133edf3604f6ef765c4700b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
