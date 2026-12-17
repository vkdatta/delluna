export const name="arrow-fat-line-down-duotone";
export const id="dl_2b05bf2739a545c5a005";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-line-down/arrow-fat-line-down-duotone.svg?v=3969395de31828ec0f3c91b0c056bfce1c5c47c52c6a8459b1eb46953d3a59bf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
