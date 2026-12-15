export const name="wifi-search-bold";
export const id="dl_1584ce493a4a44d5ab8e";
export const url=new URL("../icons/wifi-icons/wifi-search/wifi-search-bold.svg?v=8e2843f29e02474b55c10e7a139705b53f8e6c77a2f99acff24d36c09f6e2c55",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
