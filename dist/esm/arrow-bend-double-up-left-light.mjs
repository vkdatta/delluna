export const name="arrow-bend-double-up-left-light";
export const id="dl_19eab26c51ff4b71ad5c";
export const url=new URL("../icons/arrows/straight/arrow-bend-double-up-left/arrow-bend-double-up-left-light.svg?v=eea39601992ac29802b7686ed284110eb7e8b262408af912c70224d01d0066bd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
