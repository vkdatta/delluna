export const name="kitesurfing";
export const id="dl_62f1488039d0f4167551";
export const url=new URL("../icons/leisure/sports/kitesurfing/kitesurfing.svg?v=2af2b417cb6c793b8ac0c85bcd084188edde6c1bf4235175c07fd2bf6800cf19",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
