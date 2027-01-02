export const name="picture-in-picture-mobile-fill";
export const id="dl_b5f4332058d8541e918b";
export const url=new URL("../icons/media/images-gallery/picture-in-picture-mobile/picture-in-picture-mobile-fill.svg?v=e49ebaced752b791ca7edeebcedf3698196c916df1da41c8cc73e801e36f8f80",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
