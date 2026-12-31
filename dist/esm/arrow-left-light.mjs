export const name="arrow-left-light";
export const id="dl_a92e48d4cf65420290e2";
export const url=new URL("../icons/arrows/straight/arrow-left/arrow-left-light.svg?v=8825835a66e7f6111adf539ca971cf03996aae184e69b2b6d3a597943050eb3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
