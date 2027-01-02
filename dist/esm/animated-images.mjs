export const name="animated-images";
export const id="dl_93dcb28af472ef07f16b";
export const url=new URL("../icons/media/images-gallery/animated-images/animated-images.svg?v=ba487a130aecf394e152b2614bb77c0d5f811874d1b48adffb8c2f777a7d1c31",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
