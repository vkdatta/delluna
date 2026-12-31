export const name="zodiac-indian-meena-light";
export const id="dl_bb0af3ead3d140e2a7e3";
export const url=new URL("../icons/icons/zodiac-indian-meena/zodiac-indian-meena-light.svg?v=fe5be24361a740c4dd7c86152e29e850defcd81db3d729bcd24620e5d0012c0c",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
