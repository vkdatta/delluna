export const name="zodiac-indian-mesha-light";
export const id="dl_43dcb5e8f23843caa5fa";
export const url=new URL("../icons/icons/zodiac-indian-mesha/zodiac-indian-mesha-light.svg?v=be6e09e88ae51c8ccb4f613747d491f8c04caad67b88b1ab427238ce197fc2ff",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
