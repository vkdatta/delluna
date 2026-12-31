export const name="cross-thin";
export const id="dl_5b76f138fba14ad381d1";
export const url=new URL("../icons/symbols/flags-signs/cross/cross-thin.svg?v=39c1292b9572a60dd0dbf4c53a049c1d4d99259715c4fb188d5b202130f297a1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
