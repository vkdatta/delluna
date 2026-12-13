export const name="arrow-elbow-up-right-thin";
export const id="dl_55ee4127fe234874bcb9";
export const url=new URL("../icons/arrows/straight/arrow-elbow-up-right/arrow-elbow-up-right-thin.svg?v=ede9c00b99c90045f9081ea4e2afec6e3dbd8a76e8111eb1d02a667cbfcf636e",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
