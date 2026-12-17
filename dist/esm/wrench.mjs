export const name="wrench";
export const id="dl_62b09b675c3710ec4ef8";
export const url=new URL("../icons/tools-energy/hand-tools/wrench/wrench.svg?v=690d657aa4a9c99d620583cf6247cfefa5372c10e2bc60e9255a3ce19e3e9c47",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
