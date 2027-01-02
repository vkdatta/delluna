export const name="settings-seating-fill";
export const id="dl_6901778c655a7a31f72a";
export const url=new URL("../icons/ui/settings/settings-seating/settings-seating-fill.svg?v=850f445e1c9fdc6b58c9673653add6561b2e4f7b5e62f2d0b02e027ec3d26d31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
