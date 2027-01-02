export const name="backlight-low-fill";
export const id="dl_4f18bd67289ab68d8080";
export const url=new URL("../icons/mobile/screen-display/backlight-low/backlight-low-fill.svg?v=72c4bf98ef9b66f28f17a26459af3725d4dfd2ad7361e91c583274e92e2db725",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
