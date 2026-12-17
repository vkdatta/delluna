export const name="arrow-u-left-down-light";
export const id="dl_c51b41f6dbf24809b022";
export const url=new URL("../icons/arrows/straight/arrow-u-left-down/arrow-u-left-down-light.svg?v=3fd10654403cff2dc40ab20132b0af76e69bec061e8a81eaf48b4ea62228684d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
