export const name="zodiac-indian-makara-duotone";
export const id="dl_1a7a08c3900c4b6096d1";
export const url=new URL("../icons/icons/zodiac-indian-makara/zodiac-indian-makara-duotone.svg?v=981bb50e852ca94da8756d636733d6ffa9f0acb859d4f8f9b1852b8aba225412",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
