export const name="dots-six-bold";
export const id="dl_fa2a9cd5220e4772ba07";
export const url=new URL("../icons/ui/menus-navigation/dots-six/dots-six-bold.svg?v=b3dbac10eb47f42ec169a3f3433fa8813e76155cb695fd32d2a90c61865af8f1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
