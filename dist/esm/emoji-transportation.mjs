export const name="emoji-transportation";
export const id="dl_2440a7c385e5d4e8c859";
export const url=new URL("../icons/people/faces-emotions/emoji-transportation/emoji-transportation.svg?v=7d04c8262918e59c70c2c41c71c32e92580bf9efb7ec3642cd5b0793ecc271d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
