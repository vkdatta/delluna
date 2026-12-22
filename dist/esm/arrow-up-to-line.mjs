export const name="arrow-up-to-line";
export const id="dl_869a023526744bf48fe9";
export const url=new URL("../icons/arrows/straight/arrow-up-to-line/arrow-up-to-line.svg?v=ea6bf4423fcb56a52170adb0163dc1c8cde338e62ec414d9da7516046659c89a",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
