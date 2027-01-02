export const name="smiley-excited-fill";
export const id="dl_2cfd21d869cd70663a9e";
export const url=new URL("../icons/people/faces-emotions/smiley-excited/smiley-excited-fill.svg?v=0f7a6c03323d89537386acf9ecc85ea27ba42e12602715a4ae04f074bb84fbfd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
