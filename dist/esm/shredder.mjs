export const name="shredder";
export const id="dl_7ebcdd2524f841488101";
export const url=new URL("../icons/tools-energy/hand-tools/shredder/shredder.svg?v=4a525124f3100868f95d7923d880e97c78f9105eed63da35cb5b5b123353b5c0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
