export const name="zodiac-indian-mesha-bold";
export const id="dl_a07e49a03b6b4a49adef";
export const url=new URL("../icons/icons/zodiac-indian-mesha/zodiac-indian-mesha-bold.svg?v=fbaf57f5c333bac5bdcfda2fccc3baeac5fc4062e0edfc6b16f9401d42d61cd3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
