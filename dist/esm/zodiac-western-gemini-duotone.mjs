export const name="zodiac-western-gemini-duotone";
export const id="dl_a87489f9f96e4a3aa684";
export const url=new URL("../icons/icons/zodiac-western-gemini/zodiac-western-gemini-duotone.svg?v=acb9bd610a8a641f3a615ab7e2d609d302a8fa1e039c52b88523710138701605",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
