export const name="paperclip-fill";
export const id="dl_11a9833df35e4ed59c62";
export const url=new URL("../icons/communication/sharing-links/paperclip/paperclip-fill.svg?v=55f50fbcd95e07780c8dc084a7fc656526ca8268ebc9c39e777a87da583d6344",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
