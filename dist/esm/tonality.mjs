export const name="tonality";
export const id="dl_7e28f973cfeb578c7b80";
export const url=new URL("../icons/media/image-editing/tonality/tonality.svg?v=f2b9ed7f13e70504b2261e612b212ae57e8ba57fcfac8c517b6e4a1a7f2fe580",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
