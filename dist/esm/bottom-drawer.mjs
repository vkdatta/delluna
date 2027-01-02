export const name="bottom-drawer";
export const id="dl_077557f704ccc60c2ee2";
export const url=new URL("../icons/arrows/straight/bottom-drawer/bottom-drawer.svg?v=ae093b0b3bff7d0a1c14cd760cf29f6d012ae418416a28d6dccbd554d1263cc2",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
