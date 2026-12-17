export const name="arrow-fat-right";
export const id="dl_5fd54532a69543b5b69c";
export const url=new URL("../icons/arrows/block-arrows/arrow-fat-right/arrow-fat-right.svg?v=9c0185dfc665a133f3bb847e854ba83a38f20847ffdb9920a7b247b957194baf",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
