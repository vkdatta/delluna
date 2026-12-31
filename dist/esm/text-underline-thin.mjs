export const name="text-underline-thin";
export const id="dl_211f8b022a189422b85e";
export const url=new URL("../icons/text-editing/headings-fonts/text-underline/text-underline-thin.svg?v=5de702bedfb9266cac91e63805318734af97a8a698a6043d8faf912bee58ac5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
