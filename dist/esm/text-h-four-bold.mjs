export const name="text-h-four-bold";
export const id="dl_2a708737c6ee2fb036dc";
export const url=new URL("../icons/text-editing/headings-fonts/text-h-four/text-h-four-bold.svg?v=e3b2d28d2f92e6e2727e70128c5b955abdc7cc2b48e0b9e1d8fdd822c0d0a834",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
