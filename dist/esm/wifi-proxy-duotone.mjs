export const name="wifi-proxy-duotone";
export const id="dl_1bbc4f0bdaf24c969acb";
export const url=new URL("../icons/wifi-icons/wifi-proxy/wifi-proxy-duotone.svg?v=b7ed061807caab48281cb5105b4f324f13bd75cf012b8af8b3ce0d648cb4cefd",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
