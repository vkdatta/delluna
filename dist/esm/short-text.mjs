export const name="short-text";
export const id="dl_ef33d8e3efca4ada41e8";
export const url=new URL("../icons/text-editing/headings-fonts/short-text/short-text.svg?v=6c591c82eb10df4241809574a3c648d0f07813a51b74417211f6030d99d8149a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
