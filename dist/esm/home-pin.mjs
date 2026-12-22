export const name="home-pin";
export const id="dl_355b28c1a3be0d061402";
export const url=new URL("../icons/maps-places/homes-houses/home-pin/home-pin.svg?v=e44d908302c636111a8d61b33f366aeb67f08c914a19ad85328c721566968d79",import.meta.url).href;
export async function svg(){return fetch(url).then(r=>{if(!r.ok)throw new Error(`Delluna icon fetch failed: HTTP ${r.status}`);return r.text()})}
const icon={name,id,url,svg};
export default icon;
