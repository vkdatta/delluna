export const name="photo-fill";
export const id="dl_60095cf4f1969c326add";
export const url=new URL("../icons/media/images-gallery/photo/photo-fill.svg?v=e2e799b880b9dd75fa1b6360cdc955032837ad2ecee909f8661213e99c49de00",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
