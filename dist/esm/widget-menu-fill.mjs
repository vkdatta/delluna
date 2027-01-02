export const name="widget-menu-fill";
export const id="dl_3c60e4aaed7aa6d1e50b";
export const url=new URL("../icons/mobile/apps/widget-menu/widget-menu-fill.svg?v=27ba1c59980a3bb6da6923db8f831c3a6f61d9caf65fcf30df9987c04d92dd94",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
