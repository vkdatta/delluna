export const name="mobile-question-fill";
export const id="dl_fc14d2ad8a890a648781";
export const url=new URL("../icons/mobile/phone/mobile-question/mobile-question-fill.svg?v=4003e1a2bbbebe7bf6c23e37124bdc54409d2b2d9dd616ee8c74b739aaf50829",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
