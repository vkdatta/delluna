export const name="text-t";
export const id="dl_43a39aa667447341ae7f";
export const url=new URL("../icons/text-editing/headings-fonts/text-t/text-t.svg?v=00f5cc0ddab2aacaf377ffe956e2ee5375ec3395043d468cbb5937251df7fc69",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
