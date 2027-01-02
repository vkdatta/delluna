export const name="wand-stars";
export const id="dl_d6eb250bd04c5df13f1c";
export const url=new URL("../icons/leisure/entertainment-celebration/wand-stars/wand-stars.svg?v=9910e759806b2c2ec97a536f3c90dc7c917d57a14288419e21a081d4f98eb68a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
