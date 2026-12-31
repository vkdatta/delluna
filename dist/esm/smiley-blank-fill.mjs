export const name="smiley-blank-fill";
export const id="dl_14100c7fe62bce85b1be";
export const url=new URL("../icons/people/faces-emotions/smiley-blank/smiley-blank-fill.svg?v=9cb2bf556ed474df3db6d64f089a07d0a3a45a68a056b51f7b1c527e9beb8b12",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
