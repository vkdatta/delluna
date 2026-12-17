export const name="wifi-reconnect";
export const id="dl_bde270df7d8940f9802e";
export const url=new URL("../icons/wifi-icons/wifi-reconnect/wifi-reconnect.svg?v=b8e338a8cc0325ba81ecfe73cd78f8e26971674bba9e2d62f928f07b49e42037",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
