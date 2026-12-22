export const name="arrow-elbow-up-left-light";
export const id="dl_5b25a29e6d9e47f48b64";
export const url=new URL("../icons/arrows/straight/arrow-elbow-up-left/arrow-elbow-up-left-light.svg?v=382ef3da007bd464ccf3516ed94fb9381f2e8268e93ee662cd47b2cf262c2794",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
