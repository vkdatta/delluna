export const name="chevron-up-light";
export const id="dl_be5271ded5b349208e06";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-up/chevron-up-light.svg?v=24f36bdddaaec4f16b92db90822f0bcaf978843dce45bc1a3106a7283e4b4397",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
