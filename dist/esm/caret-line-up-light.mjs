export const name="caret-line-up-light";
export const id="dl_82e73eccf65e48fab5d0";
export const url=new URL("../icons/arrows/chevrons-carets/caret-line-up/caret-line-up-light.svg?v=a4ece8fbe9b376ece694845530cdf12ac4e83bdc223c4ec175c268414b2d3022",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
