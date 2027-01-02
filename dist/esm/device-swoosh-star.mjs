export const name="device-swoosh-star";
export const id="dl_ec8169d0c0c1a852dde2";
export const url=new URL("../icons/symbols/ratings-favorites/device-swoosh-star/device-swoosh-star.svg?v=0d0bb89c8d05e5a48b81e6fba2b892c3b1fd892cd0deed4865afde4262ba0dd3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
