export const name="casino-fill";
export const id="dl_aaf50110557558c5f595";
export const url=new URL("../icons/leisure/games-toys/casino/casino-fill.svg?v=3c946c91805066f0dff2d3b7e94c4a237fe6f168753dc64543e8f168a6d7c3da",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
