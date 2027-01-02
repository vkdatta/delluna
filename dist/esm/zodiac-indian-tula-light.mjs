export const name="zodiac-indian-tula-light";
export const id="dl_e326c854768e498a83e3";
export const url=new URL("../icons/icons/zodiac-indian-tula/zodiac-indian-tula-light.svg?v=130c1ad8f8534cc19ba5c24895364d6d3109f676de3d2524606522185a5b5cf1",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
