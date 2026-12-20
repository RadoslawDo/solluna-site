(function(){
var R=Math.PI/180;
function clamp(v,a,b){return Math.min(Math.max(v,a),b)}
var Z={Warsaw:[52.2,21],Berlin:[52.5,13.4],London:[51.5,-.1],Paris:[48.9,2.4],Madrid:[40.4,-3.7],Rome:[41.9,12.5],Lisbon:[38.7,-9.1],Dublin:[53.3,-6.3],Amsterdam:[52.4,4.9],Brussels:[50.8,4.4],Vienna:[48.2,16.4],Prague:[50.1,14.4],Budapest:[47.5,19],Stockholm:[59.3,18.1],Oslo:[59.9,10.7],Copenhagen:[55.7,12.6],Helsinki:[60.2,24.9],Athens:[38,23.7],Kiev:[50.5,30.5],Kyiv:[50.5,30.5],Moscow:[55.8,37.6],Istanbul:[41,29],Zurich:[47.4,8.5],Bucharest:[44.4,26.1],Sofia:[42.7,23.3],Belgrade:[44.8,20.5],Zagreb:[45.8,16],Vilnius:[54.7,25.3],Riga:[56.9,24.1],Tallinn:[59.4,24.7],Minsk:[53.9,27.6],Luxembourg:[49.6,6.1],Bratislava:[48.1,17.1],Ljubljana:[46.1,14.5],Reykjavik:[64.1,-21.9],
New_York:[40.7,-74],Chicago:[41.9,-87.6],Denver:[39.7,-105],Los_Angeles:[34,-118.2],Phoenix:[33.4,-112],Anchorage:[61.2,-149.9],Toronto:[43.7,-79.4],Vancouver:[49.3,-123.1],Edmonton:[53.5,-113.5],Winnipeg:[49.9,-97.1],Halifax:[44.6,-63.6],Mexico_City:[19.4,-99.1],Havana:[23.1,-82.4],Bogota:[4.7,-74.1],Caracas:[10.5,-66.9],Lima:[-12,-77],Santiago:[-33.4,-70.7],Sao_Paulo:[-23.5,-46.6],Buenos_Aires:[-34.6,-58.4],Montevideo:[-34.9,-56.2],Honolulu:[21.3,-157.9],
Tokyo:[35.7,139.7],Seoul:[37.6,127],Shanghai:[31.2,121.5],Hong_Kong:[22.3,114.2],Taipei:[25,121.5],Singapore:[1.35,103.8],Kuala_Lumpur:[3.1,101.7],Bangkok:[13.8,100.5],Jakarta:[-6.2,106.8],Manila:[14.6,121],Ho_Chi_Minh:[10.8,106.7],Saigon:[10.8,106.7],Kolkata:[22.6,88.4],Calcutta:[22.6,88.4],Colombo:[6.9,79.9],Dhaka:[23.8,90.4],Kathmandu:[27.7,85.3],Karachi:[24.9,67],Kabul:[34.5,69.2],Tashkent:[41.3,69.2],Almaty:[43.2,76.9],Yekaterinburg:[56.8,60.6],Novosibirsk:[55,82.9],Vladivostok:[43.1,131.9],Dubai:[25.2,55.3],Tehran:[35.7,51.4],Baghdad:[33.3,44.4],Riyadh:[24.7,46.7],Jerusalem:[31.8,35.2],
Cairo:[30,31.2],Casablanca:[33.6,-7.6],Algiers:[36.8,3.1],Tunis:[36.8,10.2],Lagos:[6.5,3.4],Accra:[5.6,-.2],Nairobi:[-1.3,36.8],Addis_Ababa:[9,38.7],Johannesburg:[-26.2,28],Windhoek:[-22.6,17.1],
Sydney:[-33.9,151.2],Melbourne:[-37.8,145],Brisbane:[-27.5,153],Perth:[-32,115.9],Adelaide:[-34.9,138.6],Darwin:[-12.5,130.8],Hobart:[-42.9,147.3],Auckland:[-36.8,174.8],Fiji:[-18.1,178.4]};
var RL={Europe:50,America:38,Asia:33,Africa:5,Australia:-30,Pacific:-10,Atlantic:40,Indian:-10,Antarctica:-75};
function where(now){var z;
 var jan=new Date(now.getFullYear(),0,1).getTimezoneOffset(),jul=new Date(now.getFullYear(),6,1).getTimezoneOffset();
 var off=-Math.max(jan,jul)/60*15;
 if(!z){try{z=Intl.DateTimeFormat().resolvedOptions().timeZone}catch(e){}}
 if(z){var a=z.split("/"),c=Z[a[a.length-1]];if(c)return{lat:c[0],lon:c[1]};
  if(RL[a[0]]!==undefined)return{lat:RL[a[0]],lon:off}}
 return{lat:45,lon:off}}
function place(){
 var now=new Date();
 var loc=where(now),lon=loc.lon,lat=loc.lat;
 var n=now.getTime()/864e5-10957.5;
 var utcH=now.getUTCHours()+now.getUTCMinutes()/60;
 var L=(280.46+0.9856474*n)%360;
 var age=((now.getTime()/864e5+2440587.5-2451550.1)/29.530588853)%1;if(age<0)age+=1;
 var eps=23.44*R;
 function pos(lonEcl,Hdeg){var dec=Math.asin(Math.sin(eps)*Math.sin(lonEcl*R));
  var alt=Math.asin(Math.sin(lat*R)*Math.sin(dec)+Math.cos(lat*R)*Math.cos(dec)*Math.cos(Hdeg*R))/R;return alt}
 var Hs=(utcH+lon/15-12)*15, Hm=Hs-360*age;
 var as=pos(L,Hs), am=pos(L+360*age,Hm);
 var sc=Math.max(innerWidth/1600,1),hz=380*sc,k=3.2;
 function put(id,H,alt){var e=document.getElementById(id);
  e.style.left=(50+(lat<0?-44:44)*Math.sin(H*R))+"%";e.style.top=(hz-alt*k)+"px";
  e.style.opacity=clamp(.18+.82*(alt+4)/8,.18,1)}
 put("sunO",Hs,as);put("moonO",Hm,am);
 /* faza Księżyca: 0 nów, .5 pełnia */
 var p=age,w=p<.5,f=w?p:1-p,r=22,rx=Math.abs(Math.cos(2*Math.PI*f))*r;
 var s2=f<.25?0:1,d="M0,-22A22,22 0 0 1 0,22A"+rx.toFixed(2)+",22 0 0 "+s2+" 0,-22Z";
 var lit=document.getElementById("lit");lit.setAttribute("d",d);lit.setAttribute("transform",(w!==(lat<0))?"":"scale(-1,1)");
}
place();setTimeout(function(){document.documentElement.className="ready"},50);setInterval(place,6e4);addEventListener("resize",place);
})();
