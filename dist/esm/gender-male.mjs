export const name="gender-male";
export const id="dl_4f1dacb587e148e3896e";
export const url=new URL("../icons/people/body-demographics/gender-male/gender-male.svg?v=6982ebcb0c4ee11658d5c601cc2739cd02a7a8937c98d31b941dc68d69527a92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
