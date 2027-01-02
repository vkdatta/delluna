export const name="emoji-nature-fill";
export const id="dl_81d48227993d7f01e3e4";
export const url=new URL("../icons/nature/plants-trees/emoji-nature/emoji-nature-fill.svg?v=6540718571450dcc7a0ef91d91688ae374e880033cd90725f6b858d8de155d43",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
