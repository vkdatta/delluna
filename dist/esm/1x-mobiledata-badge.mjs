export const name="1x-mobiledata-badge";
export const id="dl_35b37e8b008ae73ad1dd";
export const url=new URL("../icons/mobile/cellular-signal/1x-mobiledata-badge/1x-mobiledata-badge.svg?v=eccabfb7a44ea6c40f214a1f943255ba8f02204ed4545b9de6c93a9d818fe211",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
