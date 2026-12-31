export const name="arrow-u-down-right-light";
export const id="dl_f1a0f2993e504379ba22";
export const url=new URL("../icons/arrows/straight/arrow-u-down-right/arrow-u-down-right-light.svg?v=85a65d053c4076aa65aec05e481415fc8d58b5ff2def206dfb7268e3af94db80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
