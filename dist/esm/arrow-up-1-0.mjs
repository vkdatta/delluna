export const name="arrow-up-1-0";
export const id="dl_88d16836e2ac41afa3da";
export const url=new URL("../icons/arrows/straight/arrow-up-1-0/arrow-up-1-0.svg?v=1f874edd7a357796ad087b2ca22bda302ed04e5f6e2f7e1544334fd706cd88d4",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
