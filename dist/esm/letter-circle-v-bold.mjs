export const name="letter-circle-v-bold";
export const id="dl_e1e6e00c472e4a7b9604";
export const url=new URL("../icons/text-editing/headings-fonts/letter-circle-v/letter-circle-v-bold.svg?v=2c6c4412b44d19f898856042cbc378dd080ffb483db2b5e71715026b8f77ea5e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
