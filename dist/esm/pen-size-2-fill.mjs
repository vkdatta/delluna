export const name="pen-size-2-fill";
export const id="dl_7ca965396232f245f2e1";
export const url=new URL("../icons/drawing-design/drawing-tools/pen-size-2/pen-size-2-fill.svg?v=0ed8161a89de08c3b0a1820a2fa8af9a292666b472debcca0ce2cb20f35de9a4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
