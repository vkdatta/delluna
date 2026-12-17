export const name="arrows-out-line-vertical-duotone";
export const id="dl_d913d6aea00e4455b099";
export const url=new URL("../icons/arrows/swap-sync/arrows-out-line-vertical/arrows-out-line-vertical-duotone.svg?v=cc476e9c54d37efe8f4c7192346043bb47be110d8432ce7412cc2cbd05c09d39",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
