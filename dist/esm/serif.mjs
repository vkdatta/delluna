export const name="serif";
export const id="dl_e60b5c2bfdb194825739";
export const url=new URL("../icons/text-editing/headings-fonts/serif/serif.svg?v=f4bd1edc583d57dfcec5b687fb14de8e2aac4d45948ec22432794c64004c0002",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
