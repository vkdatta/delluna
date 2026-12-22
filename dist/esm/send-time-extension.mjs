export const name="send-time-extension";
export const id="dl_e8bfef4c5a6206eb7664";
export const url=new URL("../icons/communication/sharing-links/send-time-extension/send-time-extension.svg?v=4e04bdfe025c35d414f2c9a383b6db6189d8e407c3e5070f5003aa410062df22",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
