export const name="display-settings";
export const id="dl_9635e4465f26eee8071b";
export const url=new URL("../icons/ui/settings/display-settings/display-settings.svg?v=c16df6fdfc4bed6405cfb5af955988e6e4e1aa2445a683428a1c27324deb6790",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
