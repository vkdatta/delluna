export const name="ny-times-logo-light";
export const id="dl_8062930d98d64208a235";
export const url=new URL("../icons/brands/logos/ny-times-logo/ny-times-logo-light.svg?v=7a5171282daf7958772ed9eb44def5d9a479054c6d7380d77113edcf7f14d9a9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
