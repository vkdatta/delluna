export const name="dices";
export const id="dl_d7c4ae3a8d7a400f9c68";
export const url=new URL("../icons/leisure/games-toys/dices/dices.svg?v=6816546b8d6dbd40af53ac54a769b1580b5fa8f8543068956add5f672fdf36af",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
