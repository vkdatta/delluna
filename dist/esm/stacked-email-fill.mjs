export const name="stacked-email-fill";
export const id="dl_3aa8d1bfe72389857b38";
export const url=new URL("../icons/communication/email/stacked-email/stacked-email-fill.svg?v=311a27e664dc79e6e1c58086a108edc63f60f0c2962ca95b7d996de0f2aa8d30",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
