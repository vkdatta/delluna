export const name="widget-menu";
export const id="dl_cf8ac433aa22d1fbc9f5";
export const url=new URL("../icons/mobile/apps/widget-menu/widget-menu.svg?v=f29344d8c9b9d6edb123905b75f2ef747fa6c11d4b6a9edd9a813d43465e828c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
