export const name="square_swap";
export const id="dl_5667428e68ae41858541";
export const url=new URL("../icons/arrows/swap-sync/square_swap/square_swap.svg?v=8476a94100868802523ecfd0229321bb7a50b55634ab1b071cdcff75799f3ccf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
