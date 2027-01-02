export const name="emoji-objects";
export const id="dl_38cf18c6a3db62e16386";
export const url=new URL("../icons/smart-home/lighting/emoji-objects/emoji-objects.svg?v=75f809d645a10a7af67710325d1526ba25785c9f13e1a2e906ead9485baa281f",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
