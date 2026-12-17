export const name="zodiac-indian-mithuna";
export const id="dl_ac2f8d1c1b01402ba612";
export const url=new URL("../icons/icons/zodiac-indian-mithuna/zodiac-indian-mithuna.svg?v=fd69849989a6ab5d942e8fa488f710b931f2305b58732a5b3f0d7acc19f93401",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
