export const name="zodiac-western-pisces-thin";
export const id="dl_f118157c919b42108560";
export const url=new URL("../icons/icons/zodiac-western-pisces/zodiac-western-pisces-thin.svg?v=48334a6312b5ed567b392a0fc4ab34072c7242ee24d19a5be3173cc9734fe35d",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
