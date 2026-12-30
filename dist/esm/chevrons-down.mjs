export const name="chevrons-down";
export const id="dl_b11fdd6e83e84740b21b";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevrons-down/chevrons-down.svg?v=3bd1f8a257e93e4e36c38e3f0dafb03edae2bac57070e36f088045dee0e73b91",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
