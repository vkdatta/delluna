export const name="nest_wake_on_press-fill";
export const id="dl_eda0ded507fdf925d3e0";
export const url=new URL("../icons/smart-home/nest-devices/nest_wake_on_press/nest_wake_on_press-fill.svg?v=29a005a220c13dd310ac8c23dc97764814945cc93a1b21cc46f8b46565783aae",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
