export const name="arrow-fat-line-right-duotone";
export const id="dl_8c339143642249348ec7";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-right/arrow-fat-line-right-duotone.svg?v=f0cb1aef0614d5bade3903ced1ba4dfc240d68bb8da3b2b549fe877d8b45d8ba",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
