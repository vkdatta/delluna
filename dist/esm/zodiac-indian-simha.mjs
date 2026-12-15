export const name="zodiac-indian-simha";
export const id="dl_e835d61affe9411faf03";
export const url=new URL("../icons/icons/zodiac-indian-simha/zodiac-indian-simha.svg?v=5ac979d940ca1ddcc1b98098c93e403119418cb1decb6b92706ff5f19d25fb5c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
