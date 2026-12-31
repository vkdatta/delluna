export const name="corner-right-down";
export const id="dl_fc6e11c02e4d4141adeb";
export const url=new URL("../icons/arrows/turns-curves/corner-right-down/corner-right-down.svg?v=f1c84744008173430055fcbfe82f97a809ba97c90f36ad480cb7af37777d468b",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
