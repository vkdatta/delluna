export const name="chevron-last-light";
export const id="dl_2810ee51177f4568bb67";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-last/chevron-last-light.svg?v=b45dc8e86f5bad120fae75bc1508aa7c8ac2d6bceb589c8e7e03ec5b0b69757e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
