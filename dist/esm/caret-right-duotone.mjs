export const name="caret-right-duotone";
export const id="dl_801b8b91f5014b81a3b0";
export const url=new URL("../icons/arrows/chevrons-carets/caret-right/caret-right-duotone.svg?v=c964dc17e10e052ab15d22baf2c1cee691fde5513b1b3730e876a148f5098a14",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
