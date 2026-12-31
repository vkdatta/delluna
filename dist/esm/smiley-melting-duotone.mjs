export const name="smiley-melting-duotone";
export const id="dl_be437e4c0817d396b7f4";
export const url=new URL("../icons/people/faces-emotions/smiley-melting/smiley-melting-duotone.svg?v=504b70e931478d243cf24dec293eb7cb9df298152038ba93091e7423fca41dd5",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
