export const name="insert-text";
export const id="dl_8902742127a1a407338a";
export const url=new URL("../icons/text-editing/headings-fonts/insert-text/insert-text.svg?v=45b0d227c510e256c734deccef165a343a4736f34a2016080a4be45516a1ce0e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
