export const name="arrow-fat-left";
export const id="dl_7b8c5e66ac3e499388be";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-left/arrow-fat-left.svg?v=7fd7275502c8a93a0bae9dd4cb85d21c20a86cbb38c8b61e5bdf4fb94e6471ab",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
