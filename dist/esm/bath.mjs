export const name="bath";
export const id="dl_02f474327e0c46dc8672";
export const url=new URL("../icons/smart-home/appliances-kitchen/bath/bath.svg?v=59574d21631133a867488d7895554622d8cc104602b20cc59b97efdc4143210a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
