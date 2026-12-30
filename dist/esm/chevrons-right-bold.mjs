export const name="chevrons-right-bold";
export const id="dl_66a33a89e8f74b35b0a5";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-right/chevrons-right-bold.svg?v=06dc1c200e8de94e1583bffdf681b0920fdcd861cff1253e087ff509dd88ae27",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
