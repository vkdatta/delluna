export const name="chevron-right";
export const id="dl_70cd1c7ec4b0b46102f8";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-right/chevron-right.svg?v=a451ee45b58fb2a4902bbc623201a7891f588b252176b690d42837485ae0f8e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
