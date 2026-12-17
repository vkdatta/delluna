export const name="gender-nonbinary";
export const id="dl_8392c6f613d84713abd5";
export const url=new URL("../icons/people/body-demographics/gender-nonbinary/gender-nonbinary.svg?v=7d9fb18df12f2235c1031cbc1c2606053ce4db641023bf1cdad9e857861b8f18",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
