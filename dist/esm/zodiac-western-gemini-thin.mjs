export const name="zodiac-western-gemini-thin";
export const id="dl_fc5b25085f154974a43f";
export const url=new URL("../icons/icons/zodiac-western-gemini/zodiac-western-gemini-thin.svg?v=9732dc0487e98a96b7c9b80e3d74a7d7f8cbba8c1d48150e89ee9752d9b3f8aa",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
