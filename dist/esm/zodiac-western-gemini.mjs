export const name="zodiac-western-gemini";
export const id="dl_a97159f7fb4740499c64";
export const url=new URL("../icons/icons/zodiac-western-gemini/zodiac-western-gemini.svg?v=c03b73d11bef7d1bc8597075f5d6fee0d4175cf534c21ea78f2a21f60deb4546",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
