export const name="auto-towing";
export const id="dl_57456ed27951fe0180d9";
export const url=new URL("../icons/transport/cars-road/auto-towing/auto-towing.svg?v=e57f967357850f6ffffde597b68bcfa75b4491bf0ae43e9bbc39fe47f07eecd0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
