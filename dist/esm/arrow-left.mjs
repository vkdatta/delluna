export const name="arrow-left";
export const id="dl_9d9b8d4d5cca47ab8649";
export const url=new URL("../icons/arrows/straight/arrow-left/arrow-left.svg?v=3c2001cf957d182fc54927e4b286cc8cf66dd97830f441ca2650d42a63a9006a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
