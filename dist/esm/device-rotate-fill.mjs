export const name="device-rotate-fill";
export const id="dl_32740c8011364a218534";
export const url=new URL("../icons/arrows/swap-sync/device-rotate/device-rotate-fill.svg?v=a986654954bbd8fee41e80846cea2020df9d60999094237ca1db2bf14047d2d3",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
