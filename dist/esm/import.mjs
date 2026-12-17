export const name="import";
export const id="dl_5053583fcb1d4d959387";
export const url=new URL("../icons/files-storage/transfer-archive/import/import.svg?v=615b4ff7679ea9f7f879beb804d460a923dac11760eb05c97af025a088bc8f16",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
