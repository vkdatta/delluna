export const name="arrow-square-up-light";
export const id="dl_f22c8105c7e64c0db1c4";
export const url=new URL("../icons/arrows/in-circle-square/arrow-square-up/arrow-square-up-light.svg?v=83aebfc4d41c16f1dc14d6b0a9630da18c51e0f9fc14ae7dd85c281ed361f8ec",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
