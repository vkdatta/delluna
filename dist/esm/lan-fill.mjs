export const name="lan-fill";
export const id="dl_0d9635824e7c6a211228";
export const url=new URL("../icons/mobile/connectivity/lan/lan-fill.svg?v=889f80cb987c8eac93d6176a9b7eecc4c4e873e57a61fa92dcf27a746781dab6",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
