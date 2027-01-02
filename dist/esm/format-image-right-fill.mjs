export const name="format-image-right-fill";
export const id="dl_6ffe244874f2887b1c29";
export const url=new URL("../icons/text-editing/formatting/format-image-right/format-image-right-fill.svg?v=2e8373945c78e3978a9651c757fc1ee7a4117799b68114b76d0ea7a692a863ad",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
