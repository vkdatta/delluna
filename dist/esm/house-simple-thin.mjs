export const name="house-simple-thin";
export const id="dl_7981f8818d2f45b0aec8";
export const url=new URL("../icons/maps-places/homes-houses/house-simple/house-simple-thin.svg?v=5e093ce115d77dcdcf3a6180e4608df9997357f1d092bd065b5bfa7e8b945cc9",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
