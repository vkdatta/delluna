export const name="select";
export const id="dl_bc6d1613c25f1ed5cd4c";
export const url=new URL("../icons/ui/selection-controls/select/select.svg?v=a1c0323248f553c62541121d84cb7f70e83814fc165bf25bcd092ef76f5b0960",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
