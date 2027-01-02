export const name="bottom-navigation";
export const id="dl_442db7c52459b83638cf";
export const url=new URL("../icons/ui/layout-panels/bottom-navigation/bottom-navigation.svg?v=5e2732b442124e8f639fab6385b2a031837ce657bb2feb58502aa52bd69cae62",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
