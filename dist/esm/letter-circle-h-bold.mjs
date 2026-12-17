export const name="letter-circle-h-bold";
export const id="dl_1eb757768bee45cd8c35";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-h/letter-circle-h-bold.svg?v=5f0d45b0a352d3f495fb569a2bf0cf9b5409a67b183bf0b999bfc414e3b87d3a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
