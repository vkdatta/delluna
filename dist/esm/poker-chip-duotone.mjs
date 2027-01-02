export const name="poker-chip-duotone";
export const id="dl_57c2b17c0b8c4a479845";
export const url=new URL("../icons/leisure/games-toys/poker-chip/poker-chip-duotone.svg?v=81fac67bda5143e6f3c0b860b5eb6fad5468ab1a560cf9362bd0b6f327d295cc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
