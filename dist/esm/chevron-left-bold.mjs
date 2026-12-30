export const name="chevron-left-bold";
export const id="dl_9c856eff77894b7aa364";
export const url=new URL("../icons/delluna-chevrons-6-weights/chevron-left/chevron-left-bold.svg?v=3305f7cb286a04d25a9bea6f41232e0fb9ed7f18a97b101d8e878a09dac0c64e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
