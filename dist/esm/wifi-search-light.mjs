export const name="wifi-search-light";
export const id="dl_b548fce7e76f4be2bb43";
export const url=new URL("../icons/wifi-icons/wifi-search/wifi-search-light.svg?v=c512930f1c824aaa2795967a148252e6461f9d82d7d4621c55ca3f3c9cb410e4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
