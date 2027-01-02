export const name="magic-wand-thin";
export const id="dl_9888fb1952b64889844a";
export const url=new URL("../icons/leisure/entertainment-celebration/magic-wand/magic-wand-thin.svg?v=d84a0e1a8431b842479ed85d4b5b3580a6e593e26ac2358eb38fdca30ffb8132",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
