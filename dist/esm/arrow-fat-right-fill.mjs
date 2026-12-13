export const name="arrow-fat-right-fill";
export const id="dl_0b0d703745964699ae78";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-right/arrow-fat-right-fill.svg?v=4a2657d8c3c75c68ff8753163935846935aaffe99051b8162a64fbe4e16aeb3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
