export const name="gender-intersex-duotone";
export const id="dl_04595d7994c2406ab5f7";
export const url=new URL("../icons/people/body-demographics/gender-intersex/gender-intersex-duotone.svg?v=545760b89296b8ed292562bb7e9ab8981d1265030c19f0754a10568fe5b6cf63",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
