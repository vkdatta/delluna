export const name="mark-as-unread-fill";
export const id="dl_8acceb1c74d3db78edda";
export const url=new URL("../icons/communication/email/mark-as-unread/mark-as-unread-fill.svg?v=1fecba1794cf77c262f40185174c4ebbdeec5dd9d2f2b2801b143817760cb890",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
