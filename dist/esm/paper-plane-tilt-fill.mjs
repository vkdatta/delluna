export const name="paper-plane-tilt-fill";
export const id="dl_c05ae0a0d5944f768cf0";
export const url=new URL("../icons/communication/sharing-links/paper-plane-tilt/paper-plane-tilt-fill.svg?v=ed177b450c32042258e3d80f002c3659a60c0b21fd0bc784245525d070301dfc",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
