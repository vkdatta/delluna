export const name="arrow-u-right-up-thin";
export const id="dl_4adc232559854ad79ba5";
export const url=new URL("../icons/arrows/straight/arrow-u-right-up/arrow-u-right-up-thin.svg?v=91716b11f3de18e83a472c226d899cf4aea47e808ba34c78e4115dd806f078d2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
