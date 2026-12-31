export const name="list-bullets";
export const id="dl_632974164b1e4a81afec";
export const url=new URL("../icons/text-editing/lists/list-bullets/list-bullets.svg?v=5c685a673fbd053a3c548039725d1a9f902938fbcddaef3c5f958f0a64c19341",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
