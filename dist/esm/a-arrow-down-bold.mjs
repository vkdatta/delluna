export const name="a-arrow-down-bold";
export const id="dl_5bc55eeac53b4220a5a4";
export const url=new URL("../icons/arrows/straight/a-arrow-down/a-arrow-down-bold.svg?v=5477e6981cdf3b130420bcfcb1c9d6afd7128e01d1de0e8693805b3970064d57",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
