const missing=()=>new Response(null,{status:404,headers:{"Cache-Control":"no-store"}});
export {missing as GET,missing as HEAD,missing as POST,missing as PUT,missing as PATCH,missing as DELETE,missing as OPTIONS};
