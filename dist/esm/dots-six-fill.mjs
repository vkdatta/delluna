export const name="dots-six-fill";
export const id="dl_7eb6452b79e94735b1a2";
export const url=new URL("../icons/ui/menus-navigation/dots-six/dots-six-fill.svg?v=59060d157a9d48a6cbdbd3af5f5ed11bee1d37f9ed101cb27f23385da1842f99",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
