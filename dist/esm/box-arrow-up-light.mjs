export const name="box-arrow-up-light";
export const id="dl_e4653f57a30841a69c25";
export const url=new URL("../icons/ui/layout-panels/box-arrow-up/box-arrow-up-light.svg?v=4f2cb31cddd871c2c433ae74064e0af04a93eae069e2c32d828833f4870a0bc1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
