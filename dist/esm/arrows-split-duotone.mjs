export const name="arrows-split-duotone";
export const id="dl_cebb20dee16d4efaac65";
export const url=new URL("../icons/arrows/swap-sync/arrows-split/arrows-split-duotone.svg?v=be2fdc1ea346a6725ae906d2a3c40f09a3e40fc7027dd11660b697ba5236aad1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
