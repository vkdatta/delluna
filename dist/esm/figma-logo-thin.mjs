export const name="figma-logo-thin";
export const id="dl_17b63b8f696b4318a346";
export const url=new URL("../icons/brands/logos/figma-logo/figma-logo-thin.svg?v=47736a0d681397c9fa26f45065cd414af362763fd52b074fce70c3de4a0c3730",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
