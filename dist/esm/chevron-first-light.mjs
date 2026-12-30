export const name="chevron-first-light";
export const id="dl_445d9b9f7792439eaa83";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-first/chevron-first-light.svg?v=324561ede881b69c22b5e6640db46c545a287bc019cb2f610daf414ee3b06baf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
