export const name="chevrons-up-light";
export const id="dl_3b75d336d3d4480b89e3";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-up/chevrons-up-light.svg?v=aa08742b73371090ea353e3df4185f91ef6536ce0b32af2a6db17c690521c14a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
