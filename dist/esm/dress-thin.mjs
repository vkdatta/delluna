export const name="dress-thin";
export const id="dl_e930d42a44974384a5b7";
export const url=new URL("../icons/leisure/fashion/dress/dress-thin.svg?v=a5bf3be8102a41a7d22d6f9f10a5564a0abf4ca356a6cab2011fca180969a41c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
