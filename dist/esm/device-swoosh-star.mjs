export const name="device-swoosh-star";
export const id="dl_ec8169d0c0c1a852dde2";
export const url=new URL("../icons/symbols/ratings-favorites/device-swoosh-star/device-swoosh-star.svg?v=5b3f76d67e3ab158ad4c62329151a23dac0770d55ef47919f98795ec2e547b92",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
