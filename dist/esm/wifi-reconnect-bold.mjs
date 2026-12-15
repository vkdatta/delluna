export const name="wifi-reconnect-bold";
export const id="dl_ca720ddf38db49e69947";
export const url=new URL("../icons/wifi-icons/wifi-reconnect/wifi-reconnect-bold.svg?v=ee7f8780399701b9b07188e3d1ed7dcce29cbeb20e7bc96e89be799b2d69d06e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
