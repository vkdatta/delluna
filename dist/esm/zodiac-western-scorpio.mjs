export const name="zodiac-western-scorpio";
export const id="dl_971753d2637149188ca1";
export const url=new URL("../icons/icons/zodiac-western-scorpio/zodiac-western-scorpio.svg?v=cb52dda9853609fcfd72e6f9005ecbae523097882ca93226733b8135cf08ee3e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
