export const name="zodiac-indian-tula-bold";
export const id="dl_b6020cf9aa2a4999b27f";
export const url=new URL("../icons/icons/zodiac-indian-tula/zodiac-indian-tula-bold.svg?v=5e54ee4333f20e41ccc820048982fbbd08c92eb1b8545308cfe0e1e30d22b8c8",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
