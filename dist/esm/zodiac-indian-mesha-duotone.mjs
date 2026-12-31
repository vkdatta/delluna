export const name="zodiac-indian-mesha-duotone";
export const id="dl_f41c8d94d34d4f2eaaeb";
export const url=new URL("../icons/icons/zodiac-indian-mesha/zodiac-indian-mesha-duotone.svg?v=d38033b362e2d3b81856329aa36275c6191edad5691bc47a63143163d4355dcc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
