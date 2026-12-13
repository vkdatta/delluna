export const name="arrow-u-left-down-fill";
export const id="dl_addb7e09bcc64bcea7ab";
export const url=new URL("../icons/arrows/straight/arrow-u-left-down/arrow-u-left-down-fill.svg?v=bc9233d7741905c3f9635240c476fbd01d2996a4ebbed830962831d4a088c635",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
