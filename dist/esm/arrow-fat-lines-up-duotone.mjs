export const name="arrow-fat-lines-up-duotone";
export const id="dl_f38e33472d504fc996cf";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-lines-up/arrow-fat-lines-up-duotone.svg?v=4cbc4010d8d509e2ecf63a44095733a993d427388ecc9155e5e16f9945a54efc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
