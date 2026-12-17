export const name="at-thin";
export const id="dl_1297b1436a2642c1aa11";
export const url=new URL("../icons/symbols/flags-signs/at/at-thin.svg?v=0e77263c535e284b083ff0bd487e3e0e21786581462ce1fe59d45ec1d4a574e0",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
