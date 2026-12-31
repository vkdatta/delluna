export const name="arrow-u-right-down-duotone";
export const id="dl_5f31eec661f546ca9763";
export const url=new URL("../icons/arrows/straight/arrow-u-right-down/arrow-u-right-down-duotone.svg?v=e2afe126e99f97df8f44ea27ad9b0584a0e1b5ee842c7c885a3acf2bfd021330",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
