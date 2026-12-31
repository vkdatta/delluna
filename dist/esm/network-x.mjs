export const name="network-x";
export const id="dl_1422a055fbf24f8f8cbb";
export const url=new URL("../icons/mobile/cellular-signal/network-x/network-x.svg?v=7e679d83eb54daeffa9cb2d0940e75593b157c2d9c5f7bfb5ed8bfbb965f01ef",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
