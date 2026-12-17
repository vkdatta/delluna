export const name="format_image_right-fill";
export const id="dl_6ffe244874f2887b1c29";
export const url=new URL("../icons/text-editing/formatting/format_image_right/format_image_right-fill.svg?v=e492cf4caa553a9528df17dc40422e176bda0b15230584e2a7eedcbd1e99aba4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
