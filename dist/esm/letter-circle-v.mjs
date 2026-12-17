export const name="letter-circle-v";
export const id="dl_28e70ac6a1b54068a49b";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-v/letter-circle-v.svg?v=ec7bd0e75ca40467d0bbb4e9a84082c5e27c395ed7b07f8dbc139df4421ed43a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
