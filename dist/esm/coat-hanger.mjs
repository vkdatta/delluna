export const name="coat-hanger";
export const id="dl_67faea8f02514ebab014";
export const url=new URL("../icons/leisure/fashion/coat-hanger/coat-hanger.svg?v=7ac3da33bd9d508bb7ebff7eae7180d95d4549c882f2c806a23464dd12a6fd09",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
