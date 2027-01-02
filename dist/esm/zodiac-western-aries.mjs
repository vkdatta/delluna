export const name="zodiac-western-aries";
export const id="dl_259ed9ec0ccd4c34b614";
export const url=new URL("../icons/icons/zodiac-western-aries/zodiac-western-aries.svg?v=ebc8cac03bc35ec99f1b91291ff6b9a657634b7637954b39ce7b244c46a0b980",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
