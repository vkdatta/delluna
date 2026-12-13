export const name="hash-straight-light";
export const id="dl_00b5500155e24f9bb5c6";
export const url=new URL("../icons/symbols/flags-signs/hash-straight/hash-straight-light.svg?v=bcef9bde26dc805a818f86400ddbc58c7bda009c68cbf0cdbfa0797a7da774fa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
