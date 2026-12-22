export const name="text-subscript-light";
export const id="dl_f2840a108a9adde533ea";
export const url=new URL("../icons/text-editing/headings-fonts/text-subscript/text-subscript-light.svg?v=bc84c449475b0b5ef10a485da5b51bf5517cacccf2f247f5509bbdfec76c02f2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
