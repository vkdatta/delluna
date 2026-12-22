export const name="double-chevron-down";
export const id="dl_2ec7b36de1b2d921c744";
export const url=new URL("../icons/arrows/chevrons-carets/double-chevron-down/double-chevron-down.svg?v=59cce75bb4ce8b838ffd09007331f69330a31786aadc12eefb4ab637fa52b476",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
