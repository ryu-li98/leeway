{
"use strict";
const $=(s,r=document)=>r.querySelector(s), $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const MS=864e5;
const MON=['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const MONL=['January','February','March','April','May','June','July','August','September','October','November','December'];
const WDS=['Sun','Mon','Tue','Wed','Thu','Fri','Sat'];
const PAL=['#ff453a','#ff9f0a','#ffd60a','#30d158','#63e6e2','#40c8e0','#64d2ff','#0a84ff','#5e5ce6','#bf5af2','#ff375f','#ac8e68','#b2384a','#d86d3a','#1e8c86','#0f5f7a','#8d3a9c','#3b8fd4','#f5f5f7','#c7c7cc','#8e8e93','#636366','#48484a','#2c2c2e'];
const ink=h=>{const n=parseInt(h.slice(1),16),r=n>>16&255,g=n>>8&255,b=n&255;return (0.299*r+0.587*g+0.114*b)>150?'#000':'#fff'};
const scol=v=>`hsl(${Math.round(Math.max(0,Math.min(70,v-30))/70*125)} 72% ${v>=85?44:50}%)`;

/* Destinations: one representative city each. hi = average high °F by month, mm = rain mm by month, ty = typhoon/hurricane months.
   fh = typical one-way travel hours from FLL/MIA with connections, tz = hours ahead of Eastern. Climate values are approximate normals. */
const R=(id,name,city,cont,fh,tz,hi,mm,ty=[])=>({id,name,city,cont,fh,tz,hi,mm,ty});
const REGIONS=[
R('kr','South Korea','Seoul','East Asia',16,14,[34,40,50,63,73,81,84,86,79,67,52,38],[21,25,47,69,102,133,395,364,169,52,53,22],[8,9]),
R('jp','Japan','Tokyo','East Asia',15,14,[50,51,56,65,72,77,84,87,80,71,62,54],[52,56,118,125,138,168,154,168,210,198,93,51],[8,9,10]),
R('cnb','China','Beijing','East Asia',16,13,[35,41,54,69,80,87,88,86,79,67,50,38],[3,5,9,27,36,75,185,160,46,22,10,3]),
R('cns','China','Shanghai','East Asia',17,13,[47,50,57,68,77,83,90,90,82,73,63,52],[75,63,104,90,102,170,149,214,88,62,57,40],[7,8,9]),
R('hk','China','Hong Kong','East Asia',16,13,[66,67,71,77,83,87,88,88,87,83,77,70],[33,34,73,147,313,456,375,445,308,127,40,29],[7,8,9]),
R('tw','Taiwan','Taipei','East Asia',17,13,[67,68,72,78,84,90,93,92,88,81,76,70],[83,170,180,183,235,325,245,322,360,148,83,73],[7,8,9]),
R('vnn','Vietnam','Hanoi','Southeast Asia',21,12,[66,67,72,82,90,92,91,90,88,84,77,70],[19,26,44,90,188,240,288,318,265,131,43,23],[7,8,9]),
R('vnc','Vietnam','Da Nang','Southeast Asia',22,12,[77,79,83,88,92,93,93,93,89,85,81,77],[96,33,23,26,62,87,86,103,350,613,366,199],[9,10,11]),
R('vns','Vietnam','Ho Chi Minh City','Southeast Asia',21,12,[89,91,93,94,92,90,89,89,88,88,88,88],[14,4,12,50,218,312,294,270,327,267,116,48]),
R('th','Thailand','Bangkok','Southeast Asia',20,12,[90,92,93,95,93,91,90,90,89,89,89,89],[13,20,42,91,248,200,206,221,334,292,48,10]),
R('sg','Singapore','Singapore','Southeast Asia',21,13,[87,89,90,90,90,89,88,88,88,88,87,86],[242,162,185,179,172,162,158,176,169,194,256,288]),
R('id','Indonesia','Bali','Southeast Asia',26,13,[87,87,87,88,87,86,85,85,86,87,88,87],[345,274,234,88,93,53,55,25,47,63,179,276]),
R('ph','Philippines','Manila','Southeast Asia',20,13,[86,88,90,93,93,91,88,87,88,88,87,86],[17,8,9,21,165,265,420,432,355,234,121,65],[7,8,9,10]),
R('kh','Cambodia','Siem Reap','Southeast Asia',21,12,[88,91,94,96,95,92,90,89,88,87,86,86],[4,8,25,67,148,200,213,225,265,180,55,10]),
R('my','Malaysia','Kuala Lumpur','Southeast Asia',21,13,[90,91,92,92,92,91,91,91,90,90,89,89],[170,166,237,260,207,123,129,153,191,262,317,250]),
R('in','India','Delhi','South Asia',17,10.5,[70,75,86,97,104,102,94,92,93,91,82,73],[19,20,15,10,25,70,237,235,113,17,6,9]),
R('np','Nepal','Kathmandu','South Asia',21,10.75,[66,69,77,82,84,84,83,83,82,79,74,68],[14,19,34,61,124,236,363,331,200,55,8,13]),
R('lk','Sri Lanka','Colombo','South Asia',21,10.5,[87,88,89,89,88,86,86,86,86,86,86,86],[58,73,128,246,392,185,122,120,245,365,415,175]),
R('mv','Maldives','Malé','South Asia',20,10,[86,87,88,89,88,87,87,86,86,86,86,86],[114,38,74,122,219,167,149,169,199,194,231,217]),
R('ae','United Arab Emirates','Dubai','Middle East',14,9,[75,77,82,91,100,104,106,106,103,96,87,79],[19,25,22,7,0,0,1,0,0,1,3,16]),
R('jo','Jordan','Amman','Middle East',14,7,[54,57,63,73,82,87,90,90,87,80,68,58],[64,63,44,15,5,0,0,0,0,7,33,46]),
R('tr','Turkey','Istanbul','Middle East',11,8,[48,49,54,63,72,80,84,84,78,69,59,51],[105,79,69,46,36,34,33,40,58,87,95,124]),
R('eg','Egypt','Cairo','Africa',14,7,[66,69,75,83,91,94,95,95,91,86,77,69],[5,4,4,1,0,0,0,0,0,1,3,6]),
R('ma','Morocco','Marrakech','Africa',12,6,[66,68,73,77,84,92,99,99,91,82,73,67],[32,38,38,39,24,5,1,3,8,23,41,31]),
R('ke','Kenya','Nairobi','Africa',18,8,[77,79,79,76,74,72,71,72,76,77,74,75],[64,56,93,206,160,38,16,23,30,55,153,102]),
R('za','South Africa','Cape Town','Africa',18,7,[79,80,78,73,68,64,63,64,67,71,75,77],[15,17,20,41,69,93,82,77,40,30,14,17]),
R('au','Australia','Sydney','Oceania',22,16,[80,80,78,74,69,65,64,66,70,73,76,79],[91,131,117,114,100,142,80,80,68,77,84,77]),
R('nz','New Zealand','Queenstown','Oceania',24,18,[72,72,66,59,52,46,46,50,55,60,64,69],[79,59,66,64,76,66,52,62,63,75,66,78]),
R('it','Italy','Rome','Europe',10,6,[55,57,61,66,74,82,88,88,81,72,62,56],[67,73,58,81,53,34,19,37,73,113,115,81]),
R('es','Spain','Barcelona','Europe',10,6,[58,59,62,65,71,78,83,84,79,72,64,59],[41,29,42,50,53,30,22,62,81,91,58,40]),
R('fr','France','Paris','Europe',9,6,[45,47,54,60,67,73,78,77,70,61,51,46],[51,41,48,52,63,50,62,53,48,62,51,58]),
R('gb','United Kingdom','London','Europe',9,5,[47,48,53,58,64,70,74,73,68,60,52,48],[55,41,42,44,49,45,45,50,49,69,59,55]),
R('nl','Netherlands','Amsterdam','Europe',9,6,[43,44,50,57,64,69,73,73,66,58,50,44],[67,49,61,41,52,63,73,82,82,87,82,77]),
R('ch','Switzerland','Zurich','Europe',10,6,[38,41,50,57,65,72,76,75,68,57,46,39],[67,65,72,85,111,124,118,123,92,78,77,79]),
R('gr','Greece','Athens','Europe',12,7,[56,57,62,68,77,86,92,92,84,75,66,59],[57,47,41,30,23,10,6,6,15,53,60,70]),
R('pt','Portugal','Lisbon','Europe',9,5,[58,60,65,67,71,78,82,83,80,73,64,59],[100,90,52,64,52,13,4,6,30,90,115,123]),
R('hr','Croatia','Dubrovnik','Europe',13,6,[54,55,59,64,72,79,84,84,78,70,61,56],[95,104,104,103,74,49,26,73,97,139,186,139]),
R('is','Iceland','Reykjavík','Europe',8,5,[37,37,38,42,49,54,57,56,51,44,39,37],[76,72,82,58,44,50,52,62,67,86,73,79]),
R('pe','Peru','Cusco','South America',9,0,[66,66,67,68,68,67,67,68,69,70,70,69],[150,130,105,40,8,3,4,8,22,45,75,115]),
R('ar','Argentina','Buenos Aires','South America',9,2,[86,84,80,73,66,60,59,63,66,71,77,83],[122,123,154,107,92,50,53,63,78,139,131,103]),
R('arp','Argentina','Patagonia','South America',13,2,[66,66,61,54,45,39,38,43,50,56,61,64],[12,10,12,15,18,20,18,15,10,10,10,12]),
R('br','Brazil','Rio de Janeiro','South America',8.5,2,[86,87,85,82,79,77,77,78,77,79,81,84],[137,130,135,95,70,50,45,44,55,80,100,130]),
R('cl','Chile','Santiago','South America',8.5,2,[87,86,82,74,66,59,59,63,67,73,79,85],[1,2,4,14,62,85,77,57,20,14,5,2]),
R('co','Colombia','Cartagena','Caribbean & Latin America',2.5,0,[87,87,88,88,89,89,89,89,89,88,88,87],[4,1,4,23,104,113,120,125,141,231,133,40]),
R('cr','Costa Rica','San José','Caribbean & Latin America',3,-1,[75,77,79,79,79,78,77,78,79,78,76,75],[11,8,15,48,243,276,186,240,323,312,152,42]),
R('mxc','Mexico','Mexico City','Caribbean & Latin America',3.5,-1,[71,74,78,80,80,77,74,74,73,72,72,71],[8,6,9,24,51,138,165,165,138,58,13,7]),
R('mxq','Mexico','Cancún','Caribbean & Latin America',2,0,[82,83,85,87,89,90,91,91,90,88,85,83],[104,48,41,40,95,193,108,133,215,232,108,84],[8,9,10]),
R('pr','Puerto Rico','San Juan','Caribbean & Latin America',2.5,1,[83,83,84,85,87,88,88,89,89,88,86,84],[76,51,56,94,152,111,117,140,138,141,150,123],[8,9,10]),
R('ca','Canada','Banff','North America',5.5,-2,[23,30,39,48,58,66,72,71,61,49,33,24],[25,22,27,36,61,75,59,52,43,32,27,26]),
R('hi','Hawaii','Honolulu','North America',11,-5,[80,80,81,82,84,86,87,88,88,86,84,81],[58,63,52,18,19,6,14,15,19,48,80,85],[8,9])
];
const RBY=Object.fromEntries(REGIONS.map(r=>[r.id,r]));
/* Coordinates for live climate lookups (Open-Meteo historical archive). */
/* Researched trip length per stop: [essential days, full days, what it covers, source]. Days are on the ground; the app adds travel days.
   Researched Dec 2026 from travel-planning guides (source links below); entries with no source are estimates still to be checked. */
const SRC={
 ah_kr:['Asia Highlights','https://www.asiahighlights.com/south-korea/travel-itinerary-suggestions'],
 kk_vn:['Kimkim','https://kimkim.com/c/ho-chi-minh-city-hoi-an-hanoi-hue-ha-long-bay-best-itinerary-ideas'],
 ch_cn:['China Highlights','https://www.chinahighlights.com/travelguide/china-itinerary-suggestions.htm'],
 kk_jp:['Kimkim','https://kimkim.com/c/tokyo-kyoto-osaka-hiroshima-hakone-best-itinerary-ideas'],
 ah_sea:['Asia Highlights','https://asiahighlights.com/southeast-asia/how-long-spend-in-southeast-asia'],
 hf_bali:['Holafly','https://esim.holafly.com/en-au/blog/how-many-days-in-bali/'],
 ah_in:['Asia Highlights','https://www.asiahighlights.com/india/itinerary-suggestions'],
 je_np:['Journey Era','https://www.journeyera.com/nepal-itinerary-10-and-14-days/'],
 rg_tr:['Rough Guides','https://www.roughguides.com/turkey/itineraries/'],
 kk_egjo:['Kimkim','https://www.kimkim.com/c/amman-petra-wadi-rum-cairo-aswan-best-itinerary-ideas'],
 kk_jo:['Kimkim','https://kimkim.com/c/petra-best-itinerary-ideas'],
 mt_ma:['Magnificent Travel','https://www.magnificenttravel.com/en/blog/morocco/how-many-days-do-you-need-in-morocco/'],
 ww_ke:['Wild Wings Safaris','https://wild-wings-safaris.com/frequently-asked-questions/how-many-days-is-enough-for-a-kenya-safari'],
 kk_za:['Kimkim','https://kimkim.com/sc/make-the-most-of-your-time-in-south-africa'],
 kk_au:['Kimkim','https://kimkim.com/sc/make-the-most-of-your-time-in-australia'],
 nz_nz:['NewZealand.com','https://www.newzealand.com.au/info/frequently-asked-questions/how-many-days-do-i-need-for-a-both-islands-self-drive-holiday'],
 kk_it:['Kimkim','https://www.kimkim.com/c/venice-rome-florence-verona-best-itinerary-ideas'],
 sd_gr:['Santorini Dave','https://santorinidave.com/how-many-days-in-greece'],
 gti_is:['Guide to Iceland','https://guidetoiceland.is/you-guide/how-many-days-do-you-need-in-iceland'],
 kk_pe:['Kimkim','https://www.kimkim.com/c/lima-cusco-machu-picchu-sacred-valley-best-itinerary-ideas'],
 kk_ba:['Kimkim','https://kimkim.com/c/buenos-aires-best-itinerary-ideas'],
 kk_pat:['Kimkim','https://www.kimkim.com/c/how-many-days-to-spend-in-patagonia'],
 rg_br:['Rough Guides','https://www.roughguides.com/brazil/itineraries/'],
 rg_cl:['Rough Guides','https://www.roughguides.com/destinations/south-america/chile/itineraries/'],
 rg_cr:['Rough Guides','https://www.roughguides.com/costa-rica/how-to-plan-a-trip/']
};
const DAYS={
 kr:[7,10,'Seoul, Gyeongju, Busan, Jeju','ah_kr'],
 jp:[9,14,'Tokyo, Hakone, Kyoto, Nara, Osaka, Hiroshima','kk_jp'],
 cnb:[5,7,'Beijing, Great Wall, Xi’an','ch_cn'],
 cns:[3,5,'Shanghai, plus Guilin or Chengdu with more time','ch_cn'],
 hk:[2,3,'Hong Kong, Macau day trip',null],
 tw:[5,8,'Taipei, Taroko Gorge, Tainan',null],
 vnn:[4,6,'Hanoi, Ha Long Bay, Ninh Binh','kk_vn'],
 vnc:[3,4,'Hue, Hoi An, Da Nang','kk_vn'],
 vns:[3,4,'Ho Chi Minh City, Mekong Delta','kk_vn'],
 th:[10,12,'Bangkok, Chiang Mai, islands','ah_sea'],
 sg:[3,4,'Singapore',null],
 id:[7,10,'Ubud, south coast, Nusa Penida','hf_bali'],
 ph:[7,12,'Manila, Palawan, Bohol',null],
 kh:[4,7,'Siem Reap (Angkor), Phnom Penh','ah_sea'],
 my:[6,7,'Kuala Lumpur, Penang','ah_sea'],
 in:[7,14,'Delhi, Agra, Jaipur, Rajasthan','ah_in'],
 np:[10,14,'Kathmandu Valley, Pokhara trek, Chitwan','je_np'],
 lk:[7,12,'Kandy, Sigiriya, Ella, south coast',null],
 mv:[4,7,'Atoll resort',null],
 ae:[3,5,'Dubai, Abu Dhabi',null],
 jo:[5,6,'Amman, Petra, Wadi Rum, Dead Sea','kk_jo'],
 tr:[7,12,'Istanbul, Cappadocia, Ephesus, Pamukkale','rg_tr'],
 eg:[6,8,'Cairo, Luxor, Aswan, Nile cruise','kk_egjo'],
 ma:[7,10,'Marrakech, Sahara, Fes, Chefchaouen','mt_ma'],
 ke:[5,10,'Nairobi, Maasai Mara, Amboseli','ww_ke'],
 za:[8,14,'Cape Town, Winelands, Kruger, Garden Route','kk_za'],
 au:[10,16,'Sydney, Great Barrier Reef, Uluru, Melbourne','kk_au'],
 nz:[10,14,'Auckland, Rotorua, Queenstown, Milford Sound','nz_nz'],
 it:[8,14,'Rome, Florence, Venice, Amalfi Coast','kk_it'],
 es:[7,10,'Barcelona, Madrid, Seville, Granada',null],
 fr:[5,10,'Paris, Loire or Normandy, Provence',null],
 gb:[5,10,'London, Edinburgh, Cotswolds',null],
 nl:[3,5,'Amsterdam, day trips',null],
 ch:[5,8,'Zurich, Lucerne, Interlaken, Zermatt',null],
 gr:[7,12,'Athens, Santorini, Mykonos or Crete','sd_gr'],
 pt:[7,10,'Lisbon, Sintra, Porto, Algarve',null],
 hr:[7,10,'Dubrovnik, Split, Plitvice',null],
 is:[7,10,'Ring Road, Golden Circle, south coast','gti_is'],
 pe:[7,10,'Lima, Cusco, Sacred Valley, Machu Picchu','kk_pe'],
 ar:[3,4,'Buenos Aires','kk_ba'],
 arp:[5,10,'El Calafate, El Chaltén, Ushuaia','kk_pat'],
 br:[7,14,'Rio, Iguaçu Falls, Pantanal','rg_br'],
 cl:[7,14,'Santiago, Atacama, Torres del Paine','rg_cl'],
 co:[7,12,'Cartagena, Medellín, coffee region',null],
 cr:[7,10,'Arenal, Monteverde, Manuel Antonio','rg_cr'],
 mxc:[4,6,'Mexico City, Teotihuacan, Oaxaca',null],
 mxq:[4,7,'Cancún, Tulum, Chichén Itzá',null],
 pr:[3,5,'San Juan, El Yunque, Vieques',null],
 ca:[5,7,'Banff, Lake Louise, Jasper',null],
 hi:[5,10,'Oahu, Maui',null]
};
const LL={kr:[37.57,126.98],jp:[35.68,139.69],cnb:[39.90,116.40],cns:[31.23,121.47],hk:[22.32,114.17],tw:[25.03,121.57],vnn:[21.03,105.85],vnc:[16.05,108.22],vns:[10.82,106.63],th:[13.76,100.50],sg:[1.35,103.82],id:[-8.65,115.22],ph:[14.60,120.98],kh:[13.36,103.86],my:[3.14,101.69],in:[28.61,77.21],np:[27.72,85.32],lk:[6.93,79.86],mv:[4.18,73.51],ae:[25.20,55.27],jo:[31.95,35.93],tr:[41.01,28.98],eg:[30.04,31.24],ma:[31.63,-8.01],ke:[-1.29,36.82],za:[-33.92,18.42],au:[-33.87,151.21],nz:[-45.03,168.66],it:[41.90,12.50],es:[41.39,2.17],fr:[48.86,2.35],gb:[51.51,-0.13],nl:[52.37,4.90],ch:[47.37,8.54],gr:[37.98,23.73],pt:[38.72,-9.14],hr:[42.65,18.09],is:[64.15,-21.94],pe:[-13.53,-71.97],ar:[-34.60,-58.38],arp:[-50.34,-72.26],br:[-22.91,-43.17],cl:[-33.45,-70.67],co:[10.39,-75.48],cr:[9.93,-84.08],mxc:[19.43,-99.13],mxq:[21.16,-86.85],pr:[18.47,-66.11],ca:[51.18,-115.57],hi:[21.31,-157.86]};
REGIONS.forEach(r=>{let d=Math.abs(r.tz)%24;d=Math.min(d,24-d);r.tzd=d;r.toll=Math.round((r.fh+1.5*d)*10)/10;r.tier=(r.fh>=12||d>=8)?'long':(r.fh>=6||d>=5)?'medium':'short'});
const MAXTOLL=Math.max(...REGIONS.map(r=>r.toll));
const TIER={long:{label:'Long-haul',min:14,max:17,travel:2},medium:{label:'Medium-haul',min:9,max:12,travel:1},short:{label:'Short-haul',min:4,max:7,travel:0}};
const TRANK={short:0,medium:1,long:2};
const CONTS=['Asia','Europe','Africa','Oceania','South America','North America'];
const LAMBDA=0.55, MU=4;
const uid=()=>'t'+Math.random().toString(36).slice(2,8);

/* neutral starting point for a new user: 8 h Mon–Fri, the usual US federal holidays, nothing visited, no trips.
   Plans already saved (in this browser or in someone's account) keep their own settings. */
const planYear=()=>{const n=new Date();return n.getMonth()>=9?n.getFullYear()+1:n.getFullYear()};
const EA_STOPS=()=>['kr','vnn','vnc','vns','cnb','cns'].map(id=>({id,ess:DAYS[id][0],ideal:DAYS[id][1]}));
const DEFAULT=()=>({year:planYear(),target:120,hours:[0,8,8,8,8,8,0],freeFri:false,shift:'nearest',
  hol:{ny:true,mlk:true,pres:true,mem:true,jun19:true,jul4:true,lab:true,col:true,vet:true,tg:true,tg2:false,xmas:true,ny2:true},
  wWeather:60,wRain:50,tLo:65,tHi:85,perYear:3,climYears:3,shade:'',visited:[],
  perTrip:3,tripFTO:0,gap:28,spent:0,trips:[]});
const merge=d=>{const old=!d||!(d.v>=2);if(d&&old&&Array.isArray(d.trips)){const t1=d.trips.find(t=>t.id==='t1');if(t1&&Array.isArray(t1.regions)&&t1.regions.map(x=>x.id).join()==='kr,vnn,cnb')t1.regions=EA_STOPS()}
  if(d&&!(d.v>=3)&&Array.isArray(d.trips)){const t1=d.trips.find(t=>t.id==='t1');if(t1&&Array.isArray(t1.regions)){const ids=t1.regions.map(x=>x.id).join();if(ids==='kr,cnb,cns,vnn,vnc,vns'||ids==='kr,vnn,cnb'){t1.regions=EA_STOPS()}if(t1.name==='East Asia'){t1.name='South Korea, Vietnam, China';t1.nameAuto=true}}}const b=DEFAULT();const o=Object.assign(b,d||{});if(![1,2,3,4].includes(o.perTrip))o.perTrip=3;o.tripFTO=Math.max(0,o.tripFTO|0);o.spent=Math.max(0,+o.spent||0);if(![7,14,21,28,42,56].includes(o.gap))o.gap=28;delete o.farFirst;o.hol=Object.assign(DEFAULT().hol,(d&&d.hol)||{});if(!Array.isArray(o.hours)||o.hours.length!==7)o.hours=DEFAULT().hours;if(!Array.isArray(o.trips))o.trips=[];o.trips=o.trips.filter(t=>t&&Array.isArray(t.regions)).map(t=>({id:t.id||uid(),name:String(t.name||'Trip'),nameAuto:!!t.nameAuto,dropped:Array.isArray(t.dropped)?t.dropped.filter(n=>typeof n==='string').slice(0,8):[],cont:CONTS.includes(t.cont)?t.cont:'',color:/^#[0-9a-f]{6}$/i.test(t.color)?t.color:PAL[0],regions:t.regions.filter(x=>RBY[x.id]).map(x=>({id:x.id,ess:x.ess>0?Math.min(x.ess|0,60):DAYS[x.id][0],ideal:x.ideal>0?Math.min(x.ideal|0,60):DAYS[x.id][1]})).map(x=>(x.ess>x.ideal&&(x.ess=x.ideal),x)),min:old?0:t.min|0,max:old?0:t.max|0,lock:t.lock&&t.lock.s&&t.lock.e?{s:String(t.lock.s),e:String(t.lock.e)}:null}));if(!Array.isArray(o.visited))o.visited=[];o.visited=o.visited.filter(v=>RBY[v]);if(!Array.isArray(o.parked))o.parked=[];o.parked=o.parked.filter(t=>t&&Array.isArray(t.regions)&&t.regions.every(x=>RBY[x.id]&&x.ess&&x.ideal)).slice(0,10);o.trips.forEach(t=>{t.regions=groupStops(t.regions);if(t.name===tripName(t))t.nameAuto=true});o.v=3;return o};
/* keep each country's stops together, in the order the countries were added */
function groupStops(regs){const order=[];regs.forEach(x=>{const n=RBY[x.id].name;if(!order.includes(n))order.push(n)});return order.flatMap(n=>regs.filter(x=>RBY[x.id].name===n))}
const countriesOf=t=>{const o=[];t.regions.forEach(x=>{const n=RBY[x.id].name;if(!o.includes(n))o.push(n)});return o};
const tripName=t=>countriesOf(t).join(', ')||'New trip';
const shownName=t=>t.nameAuto?tripName(t):t.name;
/* PTO/FTO still free for trips = target minus what's already spent */
const freeFTO=()=>Math.max(0,S.target-S.spent);
const allotFTO=()=>S.tripFTO||Math.round(freeFTO()/Math.max(1,S.perYear));

let S, dirty=false;
function load(){try{const x=JSON.parse(localStorage.getItem('leeway-plan')||'null');if(x&&x.S){dirty=!!x.dirty;return merge(x.S)}}catch(e){}return null}
function persist(){try{localStorage.setItem('leeway-plan',JSON.stringify({S,dirty}))}catch(e){}}
S=load()||DEFAULT();
let hist=[JSON.stringify(S)],hpos=0;
/* a country belongs to one trip only: if a change puts it in two, the trip that had it first keeps it */
function dedupe(s){const seen=new Set(),gone=[];s.trips.filter(t=>t.lock).forEach(t=>countriesOf(t).forEach(n=>seen.add(n)));for(const t of s.trips){if(t.lock)continue;const own=new Set();t.regions=t.regions.filter(x=>{const n=RBY[x.id].name;if(seen.has(n)){if(!gone.includes(n))gone.push(n);return false}own.add(n);return true});own.forEach(n=>seen.add(n));if(t.nameAuto)t.name=tripName(t)}return gone}
function commit(fn,quiet){fn(S);const dup=dedupe(S);if(dup.length)setTimeout(()=>notify(`${dup.join(', ')} ${dup.length>1?'were':'was'} already in another trip, so ${dup.length>1?'they stay':'it stays'} there`),0);hist=hist.slice(0,hpos+1);hist.push(JSON.stringify(S));if(hist.length>100)hist.shift();hpos=hist.length-1;dirty=true;persist();schedule();queueCloud()}
function undo(){if(hpos>0){hpos--;S=merge(JSON.parse(hist[hpos]));dirty=true;persist();schedule();queueCloud()}}
function redo(){if(hpos<hist.length-1){hpos++;S=merge(JSON.parse(hist[hpos]));dirty=true;persist();schedule();queueCloud()}}

/* ---------- calendar model ---------- */
let Y,DIY,LAST,HOLS,HSET,HRS,PREF,SC,START=0;
const dt=i=>new Date(Date.UTC(Y,0,1+i));
const wd=i=>dt(i).getUTCDay();
const iso=i=>dt(i).toISOString().slice(0,10);
const fromIso=s=>Math.round((Date.parse(s+'T00:00:00Z')-Date.UTC(Y,0,1))/MS);
const fmt=i=>{const d=dt(i);return `${WDS[d.getUTCDay()]} ${MON[d.getUTCMonth()]} ${d.getUTCDate()}${d.getUTCFullYear()!==Y?', '+d.getUTCFullYear():''}`};
const fmtLong=i=>{const d=dt(i);return `${WDS[d.getUTCDay()]}, ${MONL[d.getUTCMonth()]} ${d.getUTCDate()}, ${d.getUTCFullYear()}`};
function holidays(){
  const y=Y,base=Date.UTC(y,0,1),out=[];
  const nth=(yy,m,w,n)=>{if(n>0){const f=new Date(Date.UTC(yy,m,1)).getUTCDay();return Date.UTC(yy,m,1+(w-f+7)%7+(n-1)*7)}const L=new Date(Date.UTC(yy,m+1,0));return Date.UTC(yy,m,L.getUTCDate()-((L.getUTCDay()-w+7)%7))};
  const tg=nth(y,10,4,4);
  const defs=[['ny',"New Year's Day",Date.UTC(y,0,1),1],['mlk','Martin Luther King Jr. Day',nth(y,0,1,3),0],['pres',"Presidents' Day",nth(y,1,1,3),0],['mem','Memorial Day',nth(y,4,1,-1),0],['jun19','Juneteenth',Date.UTC(y,5,19),1],['jul4','Independence Day',Date.UTC(y,6,4),1],['lab','Labor Day',nth(y,8,1,1),0],['col','Columbus Day',nth(y,9,1,2),0],['vet','Veterans Day',Date.UTC(y,10,11),1],['tg','Thanksgiving',tg,0],['tg2','Day after Thanksgiving',tg+MS,0],['xmas','Christmas Day',Date.UTC(y,11,25),1],['ny2',`New Year's Day ${y+1}`,Date.UTC(y+1,0,1),1]];
  for(const [k,name,t,obs] of defs){
    let sh=0;
    if(obs){const w=new Date(t).getUTCDay();if(w===6)sh=S.shift==='none'?0:-1;else if(w===0)sh=S.shift==='fri'?-2:S.shift==='nearest'?1:0}
    const i=Math.round((t+sh*MS-base)/MS);
    if(i<0||i>LAST)continue;
    out.push({k,name,i,orig:Math.round((t-base)/MS),moved:sh!==0,on:S.hol[k]!==false});
  }
  return out.sort((a,b)=>a.i-b.i);
}
/* ---------- live climate ---------- */
const CKEY='leeway-climate-v1',CTTL=180*MS;
let CLIM={data:{}};try{const c=JSON.parse(localStorage.getItem(CKEY)||'null');if(c&&c.data)CLIM=c}catch(e){}
let climState={busy:false,done:0,total:0,err:''};
const climRange=()=>{const end=new Date().getFullYear()-1;return `${end-S.climYears+1}-${end}`};
const live=id=>{const d=CLIM.data[id];return d&&d.range===climRange()?d:null};
async function fetchClimate(force){
  if(climState.busy)return;
  const range=climRange(),[y0,y1]=range.split('-').map(Number);
  const first=new Set(S.trips.flatMap(t=>t.regions.map(x=>x.id)));
  const ids=REGIONS.map(r=>r.id).sort((a,b)=>(first.has(b)?1:0)-(first.has(a)?1:0))
    .filter(id=>force||!(CLIM.data[id]&&CLIM.data[id].range===range&&Date.now()-CLIM.data[id].at<CTTL));
  if(!ids.length)return;
  climState={busy:true,done:0,total:ids.length,err:''};schedule();
  for(const id of ids){
    const [la,lo]=LL[id];
    const url=`https://archive-api.open-meteo.com/v1/archive?latitude=${la}&longitude=${lo}&start_date=${y0}-01-01&end_date=${y1}-12-31&daily=temperature_2m_max,precipitation_sum&temperature_unit=fahrenheit&precipitation_unit=mm&timezone=auto`;
    try{
      const res=await fetch(url);
      if(res.status===429){climState.err='rate';break}
      if(!res.ok)throw new Error('http '+res.status);
      const d=(await res.json()).daily;
      if(!d||!Array.isArray(d.time))throw new Error('shape');
      const hs=Array(12).fill(0),hn=Array(12).fill(0),ps=Array(12).fill(0),py=Array.from({length:12},()=>new Set());
      d.time.forEach((t,k)=>{const m=+t.slice(5,7)-1,hv=d.temperature_2m_max[k],pv=d.precipitation_sum[k];if(hv!=null){hs[m]+=hv;hn[m]++}if(pv!=null){ps[m]+=pv;py[m].add(t.slice(0,4))}});
      if(hn.some(n=>!n))throw new Error('gaps');
      CLIM.data[id]={range,at:Date.now(),hi:hs.map((v,m)=>Math.round(v/hn[m]*10)/10),mm:ps.map((v,m)=>Math.round(v/Math.max(1,py[m].size)))};
      try{localStorage.setItem(CKEY,JSON.stringify(CLIM))}catch(e){}
      climState.done++;if(climState.done%5===0||first.has(id))schedule();
    }catch(e){if(e instanceof TypeError){climState.err='offline';break}climState.err='some';climState.done++}
    await new Promise(r=>setTimeout(r,250));
  }
  climState.busy=false;schedule();
  if(climState.err==='rate')notify('Open-Meteo is limiting requests. The rest will update next time.',true);
  else if(climState.err==='offline'){if(force)notify("Couldn't reach Open-Meteo, so built-in averages are in use.",true)}
  else if(climState.done)notify('Weather data updated');
}
function climStatus(){
  if(climState.busy)return `Updating ${climState.done} of ${climState.total} places…`;
  const n=REGIONS.filter(r=>live(r.id)).length,range=climRange().replace('-','–');
  let t=n===REGIONS.length?`Live · ${range} averages`:n?`Live for ${n} of ${REGIONS.length} places`:'Built-in averages';
  if(climState.err==='offline')t+=' · offline';
  return t;
}
function mScore(r,m){
  const Lv=live(r.id),t=Lv?Lv.hi[m]:r.hi[m],mm=Lv?Lv.mm[m]:r.mm[m];
  const ts=t<S.tLo?Math.max(0,100-6*(S.tLo-t)):t>S.tHi?Math.max(0,100-6*(t-S.tHi)):100;
  let rs=mm<=60?100:Math.max(0,100-(mm-60)/240*100);
  if(r.ty.includes(m+1))rs=Math.max(0,rs-30);
  const w=S.wRain/100;return ts*(1-w)+rs*w;
}
function regScores(id){
  if(SC[id])return SC[id];
  const r=RBY[id],ms=Array.from({length:12},(_,m)=>mScore(r,m)),a=new Float32Array(LAST+1);
  for(let i=0;i<=LAST;i++){const d=dt(i),m=d.getUTCMonth(),dom=d.getUTCDate();
    a[i]=dom<15?ms[m]*(1-(15-dom)/30)+ms[(m+11)%12]*((15-dom)/30):ms[m]*(1-(dom-15)/30)+ms[(m+1)%12]*((dom-15)/30)}
  return SC[id]=a;
}
function build(){
  Y=S.year;DIY=Math.round((Date.UTC(Y+1,0,1)-Date.UTC(Y,0,1))/MS);LAST=DIY+9;
  /* trips can only start from tomorrow on: days that have already passed this year are skipped */
  {const n=new Date(),ty=n.getFullYear();START=ty<Y?0:ty>Y?DIY:Math.round((Date.UTC(ty,n.getMonth(),n.getDate())-Date.UTC(Y,0,1))/MS)+1}
  HOLS=holidays();HSET=new Map(HOLS.filter(h=>h.on).map(h=>[h.i,h]));
  HRS=new Float32Array(LAST+1);PREF=new Float64Array(LAST+2);
  for(let i=0;i<=LAST;i++){HRS[i]=HSET.has(i)?0:(+S.hours[wd(i)]||0);PREF[i+1]=PREF[i]+HRS[i]}
  SC={};
}

/* ---------- trip evaluation ---------- */
const tripTier=t=>t.regions.reduce((a,x)=>TRANK[RBY[x.id].tier]>TRANK[a]?RBY[x.id].tier:a,'short');
const tripToll=t=>t.regions.length?Math.max(...t.regions.map(x=>RBY[x.id].toll)):0;
/* Auto length = researched days on the ground + travel days, never shorter than the distance tier's minimum. */
const autoLens=t=>{const tr=TIER[tripTier(t)];const e=t.regions.reduce((a,x)=>a+x.ess,0),i=t.regions.reduce((a,x)=>a+x.ideal,0);const mn=Math.max(tr.min,e+tr.travel);return [mn,Math.min(45,Math.max(mn,i+tr.travel))]};
/* trip length is automatic; pick dates on the trip card to set your own */
const lens=t=>autoLens(t);
/* Split the days on the ground: every stop gets its essentials first, extra days go toward each stop's full length. */
function alloc(regs,G){
  const E=regs.reduce((a,x)=>a+x.ess,0),I=regs.reduce((a,x)=>a+x.ideal,0),out=regs.map(x=>x.ess);
  if(G<=E){const f=G/E;let acc=0;return regs.map((x,k)=>{const v=k===regs.length-1?G-acc:Math.round(x.ess*f);acc+=v;return Math.max(0,v)})}
  let extra=Math.min(G,I)-E;const room=regs.map(x=>x.ideal-x.ess),R=room.reduce((a,v)=>a+v,0);
  if(R>0){let acc=0;regs.forEach((x,k)=>{const v=k===regs.length-1?extra-acc:Math.round(extra*room[k]/R);out[k]+=v;acc+=v})}
  let over=G-Math.max(E,I);if(over>0){let acc=0;regs.forEach((x,k)=>{const v=k===regs.length-1?over-acc:Math.round(over*x.ideal/I);out[k]+=v;acc+=v})}
  return out;
}
function evalWin(t,s,L,detail,perO){
  const regs=t.regions,tier=TIER[tripTier(t)],tv=Math.min(tier.travel,L);
  const per=perO&&perO.length===regs.length?perO.slice():alloc(regs,Math.max(0,L-tv)),I=regs.reduce((a,x)=>a+x.ideal,0);
  const freeFri=S.freeFri&&wd(s)===5&&HRS[s]>0;
  let val=0,sea=0,n=0,ri=0,used=0,g=0;const days=detail?[]:null;const arrs=regs.map(x=>regScores(x.id));
  for(let k=0;k<L;k++){
    const i=s+k,travel=(tv>=1&&k===0)||(tv>=2&&k===L-1);
    let sc,rid,dv;
    if(travel){rid=regs[k===0?0:regs.length-1].id;sc=arrs[k===0?0:regs.length-1][i];dv=0.3}
    else{
      while(ri<regs.length-1&&used>=per[ri]){ri++;used=0}
      rid=regs[ri].id;sc=arrs[ri][i];used++;g++;
      dv=(1-S.wWeather/100)+S.wWeather/100*sc/100;
      if(g>I)dv*=0.3;               // days past the researched full length add little
      sea+=sc;n++;
    }
    if(k===0&&freeFri)dv*=0.5;
    val+=dv;
    if(days)days.push({i,r:rid,sc,travel});
  }
  let cost=PREF[s+L]-PREF[s];if(freeFri)cost-=HRS[s];
  val-=LAMBDA*cost/8;
  return {s,e:s+L-1,L,cost,val,season:n?sea/n:0,freeFri,days,per};
}
/* a locked trip is frozen: same dates, same days per stop and the PTO/FTO hours it had when it was locked */
function lockedWin(t,detail){
  const lk=t.lock,s=fromIso(lk.s),e=fromIso(lk.e);if(!(s>=0&&e>=s&&e<=LAST))return null;
  const c=evalWin(t,s,e-s+1,detail,lk.per);
  if(lk.cost!=null){c.cost=lk.cost;c.freeFri=!!lk.freeFri}else{lk.per=c.per;lk.cost=c.cost;lk.freeFri=c.freeFri}
  c.locked=true;return c;
}
/* "Other dates": windows already shown for this exact trip are skipped until its countries or length change */
const avoidSig=t=>t.regions.map(x=>x.id+':'+x.ess+':'+x.ideal).join()+'|'+(t.min||0)+'|'+(t.max||0);
function cands(t){
  if(t.lock){const c=lockedWin(t);return c?[c]:[]}
  if(t.fixed){const s=fromIso(t.fixed.s),e=fromIso(t.fixed.e);return (s>=0&&e>=s&&e<=LAST)?[evalWin(t,s,e-s+1)]:[]}
  const all=candsAll(t);if(!t.avoid||!t.avoid.length||t.avoidSig!==avoidSig(t))return all;
  const av=t.avoid.map(([a,b])=>[fromIso(a),fromIso(b)]);
  const f=all.filter(c=>!av.some(([a,b])=>c.s<=b&&c.e>=a));return f.length?f:all;
}
function candsAll(t){
  const [mn,mx]=lens(t),B=[],C=[],M=[];
  for(let s=START;s<DIY;s++){let best=null,cheap=null,mid=null;const half=Math.round((mn+mx)/2);
    for(let L=mn;L<=mx;L++){if(s+L-1>LAST)break;const c=evalWin(t,s,L);if(!best||c.val>best.val)best=c;if(L===mn)cheap=c;if(L===half)mid=c}
    if(best)B.push(best);if(cheap&&cheap!==best)C.push(cheap);if(mid&&mid!==best&&mid!==cheap)M.push(mid)}
  /* keep the best windows at every length range, so the year plan can trim a trip when PTO/FTO runs short */
  const top=(a,n)=>a.sort((x,y)=>y.val-x.val).slice(0,n);
  return [...top(B,150),...top(C,90),...top(M,60)];
}
/* trips must be at least "Space between trips" days apart */
const clear=(c,sel)=>{const g=S.gap||0;for(const o of sel){if(!o)continue;if(!(c.s>o.c.e+g||c.e<o.c.s-g))return false}return true};
function plan(){
  const trips=S.trips.filter(t=>t.regions.length);
  /* locked trips first, then trips with dates you picked, then the rest fit around them */
  const pin=t=>t.lock?0:t.fixed?1:2,order=[...trips].sort((a,b)=>pin(a)-pin(b));
  const score=x=>x.v-MU*Math.max(0,x.h+S.spent-S.target)/8;
  let beam=[{sel:[],last:-1e9,h:0,v:0}];
  for(const t of order){
    const cs=cands(t),nx=[];
    for(const st of beam){
      for(const c of cs){
        if(!t.lock&&!t.fixed&&!clear(c,st.sel))continue;
        nx.push({sel:[...st.sel,{t,c}],last:Math.max(st.last,c.e),h:st.h+c.cost,v:st.v+c.val});
      }
      if(!(t.lock||t.fixed)||!cs.length)nx.push({sel:[...st.sel,null],last:st.last,h:st.h,v:st.v-60});
    }
    nx.sort((a,b)=>score(b)-score(a));beam=nx.slice(0,600);
  }
  const best=beam[0],res=new Map();
  best.sel.forEach(x=>{if(x)res.set(x.t.id,x.t.lock?lockedWin(x.t,true):evalWin(x.t,x.c.s,x.c.L,true))});
  let days=0;res.forEach(c=>days+=c.L);
  return {res,hours:best.h,days,sel:best.sel.filter(Boolean)};
}
/* Suggestions are groups of nearby countries (Countries per trip, 3 by default), each with all its stops. */
const COUNTRIES=[...new Set(REGIONS.map(r=>r.name))].map(n=>{const regs=REGIONS.filter(r=>r.name===n);return {name:n,regs,lat:regs.reduce((a,r)=>a+LL[r.id][0],0)/regs.length,lon:regs.reduce((a,r)=>a+LL[r.id][1],0)/regs.length}});
const CBY=Object.fromEntries(COUNTRIES.map(C=>[C.name,C]));
const km=(A,B)=>{const R=6371,r=Math.PI/180,dl=(B.lat-A.lat)*r,dn=(B.lon-A.lon)*r,h=Math.sin(dl/2)**2+Math.cos(A.lat*r)*Math.cos(B.lat*r)*Math.sin(dn/2)**2;return 2*R*Math.asin(Math.sqrt(h))};
const stopFor=id=>({id,ess:DAYS[id][0],ideal:DAYS[id][1]});
const visitedC=C=>C.regs.every(r=>S.visited.includes(r.id));
/* Suggestions: every unplanned country starts a few nearby combos; Refresh reshuffles them and skips combos already shown. */
let sugSeed=1,sugCont='';const sugShown=new Set();
const rng=seed=>{let a=seed>>>0;return ()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return ((t^t>>>14)>>>0)/4294967296}};
const gkey=g=>g.map(C=>C.name).sort().join('|');
function groups(){
  const R=rng(sugSeed*7919+13);
  const used=new Set(S.trips.flatMap(t=>countriesOf(t))),ok=COUNTRIES.filter(C=>!used.has(C.name)&&!visitedC(C)&&(!sugCont||contOfC(C)===sugCont)),seen=new Set(),out=[];
  for(const A of ok){
    const pool=ok.filter(B=>B!==A).map(B=>({B,d:km(A,B)})).filter(x=>x.d<4500).sort((x,y)=>x.d-y.d).slice(0,7).map(x=>x.B);
    for(let v=0;v<3;v++){
      /* first combo: the nearest neighbours; the others: a random pick from the 7 nearest */
      const near=v===0?pool.slice(0,S.perTrip-1):[...pool].sort(()=>R()-.5).slice(0,S.perTrip-1);
      const g=[A],rest=[...near];while(rest.length){const last=g[g.length-1];rest.sort((x,y)=>km(last,x)-km(last,y));g.push(rest.shift())}
      const key=gkey(g);if(seen.has(key))continue;seen.add(key);out.push(g);
    }
  }
  return out;
}
function suggest(P){
  const left=S.target-S.spent-P.hours,sel=P.sel,out=[],R=rng(sugSeed*104729+7);
  let gs=groups(),fresh=gs.filter(g=>!sugShown.has(gkey(g)));
  /* once every combo has been shown, start over */
  if(fresh.length<5){sugShown.clear();fresh=gs}
  for(const g of fresh){
    const t={id:'_'+g.map(C=>C.name).join(),regions:g.flatMap(C=>C.regs.filter(r=>!S.visited.includes(r.id)).map(r=>stopFor(r.id)))},toll=tripToll(t),[mn,mx]=autoLens(t),Ls=[...new Set([mn,Math.round((mn+mx)/2),mx])];let best=null,bs=-1e9;
    for(let s=START;s<DIY;s++)for(const L of Ls){
      if(s+L-1>LAST)continue;const c=evalWin(t,s,L);
      if(!clear(c,sel))continue;
      const sc=c.val-MU*Math.max(0,c.cost-Math.max(0,left))/8;if(sc>bs){bs=sc;best=c}
    }
    if(best){const r=RBY[t.regions.reduce((a,x)=>RBY[x.id].toll>RBY[a.id].toll?x:a).id];out.push({g,names:g.map(C=>C.name),t,r,toll,c:evalWin(t,best.s,best.L,true),fits:best.cost<=left,rank:best.season*.55+toll/MAXTOLL*45-(best.cost<=left?0:25)+g.length*3+(R()-.5)*14})}
  }
  out.sort((a,b)=>b.rank-a.rank);
  /* five at a time: a country appears once, and a region at most twice unless a continent is picked */
  const pick=[],usedN=new Set(),perC={},cap=sugCont?5:2;
  for(const x of out){if(pick.length>=5)break;if(x.names.some(n=>usedN.has(n))||(perC[x.r.cont]||0)>=cap)continue;x.names.forEach(n=>usedN.add(n));perC[x.r.cont]=(perC[x.r.cont]||0)+1;pick.push(x)}
  /* small continents run out of unique countries: fill the row with other combos, sharing at most one country with any shown */
  for(const x of out){if(pick.length>=5)break;if(pick.includes(x)||pick.some(y=>y.names.filter(n=>x.names.includes(n)).length>1))continue;pick.push(x)}
  return {list:pick,left};
}

/* ---------- continent filter: best mix of countries for one trip ---------- */
function contOfC(C){const r=C.regs[0];if(r.id==='tr')return 'Europe';if(r.id==='co')return 'South America';return ({'East Asia':'Asia','Southeast Asia':'Asia','South Asia':'Asia','Middle East':'Asia','Africa':'Africa','Oceania':'Oceania','Europe':'Europe','South America':'South America','Caribbean & Latin America':'North America','North America':'North America'})[r.cont]}
function bestOrder(g){if(g.length<3)return g;let best=g,bd=1e18;const perm=(a,cur)=>{if(!a.length){const d=cur.slice(1).reduce((x,C,i)=>x+km(cur[i],C),0);if(d<bd){bd=d;best=cur}return}a.forEach((C,i)=>perm([...a.slice(0,i),...a.slice(i+1)],[...cur,C]))};perm(g,[]);return best}
function combosFor(tripId,cont){
  build();const P=plan(),others=P.sel.filter(o=>o.t.id!==tripId);
  const used=new Set(S.trips.filter(t=>t.id!==tripId).flatMap(t=>countriesOf(t)));
  const pool=COUNTRIES.filter(C=>contOfC(C)===cont&&!used.has(C.name)&&!visitedC(C)),k=Math.min(S.perTrip,pool.length);if(!k)return [];
  /* candidate mixes: every country with pairs from its five nearest neighbours, so mixes stay compact */
  const sets=new Map();
  for(const A of pool){const near=pool.filter(B=>B!==A).sort((x,y)=>km(A,x)-km(A,y)).slice(0,5);
    const pick=(st,cur)=>{if(cur.length===k-1){const g=[A,...cur],key=g.map(C=>C.name).sort().join('|');if(!sets.has(key))sets.set(key,g);return}for(let i=st;i<near.length;i++)pick(i+1,[...cur,near[i]])};pick(0,[])}
  const allot=allotFTO(),out=[];
  for(const g0 of sets.values()){
    const g=bestOrder(g0),route=g.slice(1).reduce((a,C,i)=>a+km(g[i],C),0);
    const t={id:'_c',regions:g.flatMap(C=>C.regs.filter(r=>!S.visited.includes(r.id)).map(r=>stopFor(r.id)))};
    const [mn,mx]=autoLens(t),Ls=[...new Set([mn,Math.round((mn+mx)/2),mx])];let best=null,bs=-1e9;
    for(let s=START;s<DIY;s++)for(const L of Ls){if(s+L-1>LAST)continue;const c=evalWin(t,s,L);if(!clear(c,others))continue;const sc=c.val-2*Math.max(0,c.cost-allot)/8;if(sc>bs){bs=sc;best=c}}
    if(best)out.push({names:g.map(C=>C.name),rank:best.season*.6-Math.max(0,best.cost-allot)/8*1.5-route/1000*1.2+tripToll(t)/MAXTOLL*10});
  }
  return out.sort((a,b)=>b.rank-a.rank);
}
const comboCache={};
/* make a trip match "Countries per trip": drop the last-added countries, or add the nearest free ones (same continent when a filter is set) */
function fitTrip(t,n,s){
  if(t.lock)return;
  let names=countriesOf(t);if(!names.length)return;
  if(names.length>n){const keep=names.slice(0,n);t.dropped=[...names.slice(n),...(t.dropped||[])].filter((v,i,a)=>a.indexOf(v)===i);t.regions=t.regions.filter(x=>keep.includes(RBY[x.id].name))}
  else if(names.length<n){
    const taken=new Set(s.trips.flatMap(x=>countriesOf(x)));
    /* countries this trip lost when the number went down come back first */
    while(names.length<n&&t.dropped&&t.dropped.length){const back=t.dropped.shift();if(taken.has(back)||!CBY[back])continue;CBY[back].regs.filter(r=>!s.visited.includes(r.id)).forEach(r=>t.regions.push(stopFor(r.id)));taken.add(back);names=countriesOf(t)}
    const mine=names.map(m=>CBY[m]);
    const pool=COUNTRIES.filter(C=>!taken.has(C.name)&&!C.regs.every(r=>s.visited.includes(r.id))&&(!t.cont||contOfC(C)===t.cont))
      .map(C=>({C,d:Math.min(...mine.map(M=>km(M,C)))})).filter(x=>t.cont||x.d<4500).sort((a,b)=>a.d-b.d);
    for(const {C} of pool.slice(0,Math.max(0,n-names.length)))C.regs.filter(r=>!s.visited.includes(r.id)).forEach(r=>t.regions.push(stopFor(r.id)));
  }
  if(t.nameAuto)t.name=tripName(t);
}
function applyCombo(i,idx){const t=S.trips[i],cc=comboCache[t.id];if(!cc||!cc.list.length)return false;const pick=cc.list[idx%cc.list.length];cc.idx=idx%cc.list.length;
  commit(s=>{const tt=s.trips[i];tt.cont=cc.cont;tt.regions=pick.names.flatMap(n=>CBY[n].regs.filter(r=>!s.visited.includes(r.id)).map(r=>stopFor(r.id)));tt.nameAuto=true;tt.name=tripName(tt);tt.min=0;tt.max=0;tt.lock=null});return true}

/* ---------- popovers ---------- */
const pop=$('#pop');let popAnchor=null,popKind=null;
function openPop(anchor,kind,fill){
  closePop();popAnchor=anchor;popKind=kind;
  pop.className='pop '+kind;pop.removeAttribute('role');pop.style.minWidth='';pop.onclick=null;pop.onkeydown=null;
  pop.setAttribute('role',kind==='cmenu'?'menu':kind==='list'?'listbox':'dialog');
  fill(pop);pop.hidden=false;anchor.setAttribute('aria-expanded','true');placePop();
  void pop.offsetWidth;pop.classList.add('anim');
  const f=pop.querySelector('[data-focus]')||pop.querySelector('button:not([disabled]),[tabindex="0"]');
  f&&f.focus({preventScroll:true});
  if(kind==='list'){const cur=pop.querySelector('[aria-selected="true"]');if(cur)pop.scrollTop=cur.offsetTop-pop.clientHeight/2+cur.offsetHeight/2}
}
function closePop(refocus){if(!popAnchor)return;pop.hidden=true;pop.classList.remove('anim');popAnchor.removeAttribute('aria-expanded');const a=popAnchor;popAnchor=null;popKind=null;if(refocus&&document.contains(a))a.focus({preventScroll:true})}
function placePop(){
  if(!popAnchor)return;const r=popAnchor.getBoundingClientRect(),pw=pop.offsetWidth,ph=pop.offsetHeight;
  let top=r.bottom+8,up=false;if(top+ph>innerHeight-12&&r.top-8-ph>12){top=r.top-8-ph;up=true}
  let left=popKind==='cmenu'?r.right-pw:r.left;const m=popKind==='cmenu'?8:12;
  left=Math.max(m,Math.min(left,innerWidth-pw-m));top=Math.max(m,Math.min(top,innerHeight-ph-m));
  pop.style.left=left+'px';pop.style.top=top+'px';
  pop.style.transformOrigin=`${Math.max(0,Math.min(pw,r.left+r.width/2-left))}px ${up?'100%':'0'}`;
}
document.addEventListener('pointerdown',e=>{if(popAnchor&&!pop.contains(e.target)&&!popAnchor.contains(e.target))closePop()},true);
addEventListener('resize',()=>{popKind==='cmenu'?closePop():placePop()});
addEventListener('scroll',()=>{$('#top').classList.toggle('scrolled',scrollY>4);popKind==='cmenu'?closePop():placePop()},{passive:true});
function toggleOr(anchor){if(popAnchor===anchor){closePop(true);return true}return false}

function listKeys(e){
  const items=$$('.lo',pop),i=items.indexOf(document.activeElement);
  const go=k=>{e.preventDefault();const n=items[Math.max(0,Math.min(items.length-1,k))];n&&n.focus()};
  if(e.key==='ArrowDown')go(i+1);else if(e.key==='ArrowUp')go(i<0?0:i-1);
  else if(e.key==='PageDown')go(i+8);else if(e.key==='PageUp')go(i-8);
  else if(e.key==='Home')go(0);else if(e.key==='End')go(items.length-1);
  else if(e.key==='Tab'){e.preventDefault();closePop(true)}
}
function openList(anchor,items,cur,onPick){
  if(toggleOr(anchor))return;
  openPop(anchor,'list',p=>{
    p.style.minWidth=anchor.offsetWidth+'px';
    p.innerHTML=items.map(it=>it.group!=null?`<div class="lh">${esc(it.group)}</div>`:`<button class="lo" role="option" aria-selected="${it.v===cur}" data-v="${esc(it.v)}"${it.v===cur?' data-focus':''}>${it.dot?`<i class="ldot" style="--c:${it.dot}"></i>`:''}<span>${esc(it.label)}</span>${it.sub?`<span class="lsub">${esc(it.sub)}</span>`:''}</button>`).join('');
  });
  pop.onclick=e=>{const b=e.target.closest('.lo');if(b){const v=b.dataset.v;closePop(true);onPick(v)}};
  pop.onkeydown=listKeys;
}
function openSelect(sel){
  const items=[];
  for(const ch of sel.children){if(ch.tagName==='OPTGROUP'){items.push({group:ch.label});for(const o of ch.children)items.push({v:o.value,label:o.textContent,dot:o.dataset.c})}else items.push({v:ch.value,label:ch.textContent,dot:ch.dataset.c})}
  openList(sel,items,sel.value,v=>{sel.value=v;sel.dispatchEvent(new Event('change',{bubbles:true}))});
}
document.addEventListener('mousedown',e=>{const s=e.target.closest&&e.target.closest('select');if(!s)return;e.preventDefault();s.focus({preventScroll:true});openSelect(s)},true);
document.addEventListener('keydown',e=>{const s=e.target.closest&&e.target.closest('select');if(s&&(e.key==='Enter'||e.key===' '||e.key==='F4'||(e.altKey&&/Arrow(Down|Up)/.test(e.key)))){e.preventDefault();openSelect(s)}},true);

function openCal(anchor,o){
  if(toggleOr(anchor))return;
  let foc=o.value,vm=dt(foc).getUTCMonth(),vy=dt(foc).getUTCFullYear();
  const todayI=(()=>{const n=new Date();return Math.round((Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())-Date.UTC(Y,0,1))/MS)})();
  const draw=()=>{
    const first=Date.UTC(vy,vm,1),fw=new Date(first).getUTCDay(),base=Math.round((first-Date.UTC(Y,0,1))/MS)-fw;let g='';
    for(let k=0;k<42;k++){const i=base+k,d=dt(i),c=['cd'];if(d.getUTCMonth()!==vm)c.push('out');const dis=i<o.min||i>o.max;if(dis)c.push('dis');if(i===o.value)c.push('sel');
      if(o.rs!=null&&o.re!=null&&i>=o.rs&&i<=o.re){c.push('inr');if(i===o.rs)c.push('rs');if(i===o.re)c.push('re')}
      if(HSET.has(i))c.push('hol');if(i===todayI)c.push('today');
      g+=`<button class="${c.join(' ')}" data-i="${i}" tabindex="${i===foc?0:-1}" aria-label="${fmtLong(i)}${HSET.has(i)?', '+esc(HSET.get(i).name):''}"${dis?' disabled':''}>${d.getUTCDate()}</button>`}
    pop.innerHTML=`<div class="ch"><button class="cnv" data-n="-1" aria-label="Previous month">‹</button><div class="ct" aria-live="polite">${MONL[vm]} ${vy}</div><button class="cnv" data-n="1" aria-label="Next month">›</button></div><div class="cw">${'SMTWTFS'.split('').map(x=>`<span>${x}</span>`).join('')}</div><div class="cg" role="grid">${g}</div><div class="cf">${esc(o.hint)}</div>`;
  };
  const move=(nf,focus)=>{foc=Math.max(o.min,Math.min(o.max,nf));const d=dt(foc);vm=d.getUTCMonth();vy=d.getUTCFullYear();draw();if(focus){const b=pop.querySelector(`.cd[data-i="${foc}"]`);b&&b.focus()}};
  openPop(anchor,'cal',()=>draw());
  const b=pop.querySelector(`.cd[data-i="${foc}"]`);b&&b.focus();
  pop.onclick=e=>{const n=e.target.closest('.cnv');if(n){let m=vm+ +n.dataset.n,yy=vy;if(m<0){m=11;yy--}if(m>11){m=0;yy++}vm=m;vy=yy;draw();pop.querySelector(`.cnv[data-n="${n.dataset.n}"]`).focus();return}
    const c=e.target.closest('.cd');if(c&&!c.disabled){const i=+c.dataset.i;closePop(true);o.onPick(i)}};
  pop.onkeydown=e=>{const c=e.target.closest('.cd');if(!c)return;const i=+c.dataset.i;
    const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];
    if(k){e.preventDefault();move(i+k,true)}
    else if(e.key==='PageUp'||e.key==='PageDown'){e.preventDefault();const d=dt(i);const nd=Date.UTC(d.getUTCFullYear(),d.getUTCMonth()+(e.key==='PageUp'?-1:1),Math.min(d.getUTCDate(),28));move(Math.round((nd-Date.UTC(Y,0,1))/MS),true)}};
}
function openColor(anchor,cur,title,onPick){
  if(toggleOr(anchor))return;
  openPop(anchor,'color',p=>{p.innerHTML=`<div class="pt">${esc(title)}</div><div class="cgrid">${PAL.map(c=>`<button class="cs${c===cur?' on':''}" style="--c:${c}" data-c="${c}" aria-label="Color ${c}"${c===cur?' data-focus':''}></button>`).join('')}</div><div class="pf"><i class="cdot" style="--c:${cur}"></i><span class="hex tn">${cur.toUpperCase()}</span><label class="btn sm more">More colors<input type="color" value="${cur}" aria-label="Custom color"></label></div>`});
  pop.onclick=e=>{const b=e.target.closest('.cs');if(b){closePop(true);onPick(b.dataset.c)}};
  const ci=pop.querySelector('input[type=color]');
  ci.addEventListener('input',()=>{pop.querySelector('.cdot').style.setProperty('--c',ci.value);pop.querySelector('.hex').textContent=ci.value.toUpperCase();onPick(ci.value,true)});
  pop.onkeydown=e=>{const bs=$$('.cs',pop),i=bs.indexOf(document.activeElement);if(i<0)return;const k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-9,ArrowDown:9}[e.key];if(k){e.preventDefault();const n=bs[i+k];n&&n.focus()}};
}

/* ---------- holidays picker ---------- */
function fillHols(p){
  p.innerHTML=`<div class="pt">Holidays ${Y}</div><div class="hlist">${HOLS.map(h=>{const u=LP&&holUse(LP).get(h.k);return `<label class="hol"><input type="checkbox" class="ck" data-act="hol" data-k="${h.k}"${h.on?' checked':''}${h.k===HOLS[0].k?' data-focus':''}><span class="hn">${esc(h.name)}${h.moved?` <span class="mv">from ${WDS[wd(h.orig)]}</span>`:''}</span>${u?`<span class="hu" title="Inside ${esc(shownName(u.t))}"><i style="--c:${u.t.color}"></i></span>`:''}<span class="hd">${fmt(h.i)}</span></label>`}).join('')}</div>
  <div class="hshift"><div class="lab">Weekend holidays move to</div><div class="seg3" role="radiogroup" aria-label="Weekend holiday rule">${[['fri','Friday before'],['nearest','Closest weekday'],['none',"Don't move"]].map(([v,l])=>`<button role="radio" aria-checked="${S.shift===v}" class="${S.shift===v?'on':''}" data-act="shiftv" data-v="${v}">${l}</button>`).join('')}</div></div>`;
}
const holBtn=$('#holBtn');
holBtn.addEventListener('click',()=>{if(toggleOr(holBtn))return;openPop(holBtn,'hols',fillHols);
  pop.onkeydown=e=>{if(e.key==='Tab'){const f=$$('input,button',pop);if(!e.shiftKey&&document.activeElement===f[f.length-1]){e.preventDefault();f[0].focus()}else if(e.shiftKey&&document.activeElement===f[0]){e.preventDefault();f[f.length-1].focus()}}}});

/* ---------- menu ---------- */
const mac=/Mac|iP(hone|ad|od)/.test(navigator.platform||navigator.userAgent);
const kb=(x,sh)=>`<kbd>${mac?(sh?'⇧⌘':'⌘'):(sh?'Ctrl+Shift+':'Ctrl+')}${x}</kbd>`;
const moreBtn=$('#moreBtn');
moreBtn.addEventListener('click',()=>{
  if(toggleOr(moreBtn))return;
  openPop(moreBtn,'cmenu',p=>{p.innerHTML=`<button class="cm-act" role="menuitem" data-m="new"><span>New plan</span></button><button class="cm-act" role="menuitem" data-m="open"><span>Open…</span>${kb('O')}</button><div class="cm-sep"></div><button class="cm-act" role="menuitem" data-m="saveas"><span>Download a copy</span>${kb('S',1)}</button><button class="cm-act" role="menuitem" data-m="copy"><span>Copy plan</span></button><button class="cm-act" role="menuitem" data-m="export"><span>Copy trips for Trip Planner</span></button><div class="cm-sep"></div><button class="cm-act" role="menuitem" data-m="undo"><span>Undo</span>${kb('Z')}</button><button class="cm-act" role="menuitem" data-m="redo"><span>Redo</span>${kb('Z',1)}</button><div class="cm-sep"></div><button class="cm-act" role="menuitem" data-m="reset"><span>Reset to defaults</span></button>`});
  pop.onclick=e=>{const b=e.target.closest('.cm-act');if(!b)return;closePop(true);menuAct(b.dataset.m)};
  pop.onkeydown=e=>{const it=$$('.cm-act',pop),i=it.indexOf(document.activeElement);if(e.key==='ArrowDown'){e.preventDefault();it[(i+1)%it.length].focus()}else if(e.key==='ArrowUp'){e.preventDefault();it[(i-1+it.length)%it.length].focus()}else if(e.key==='Tab'){e.preventDefault();closePop(true)}};
});
function menuAct(m){
  if(m==='new')commit(s=>{s.trips=[]}),notify('New plan started. Undo brings the old one back.');
  else if(m==='open')$('#fileIn').click();
  else if(m==='saveas')save();
  else if(m==='copy')copyText(JSON.stringify({app:'leeway',version:1,plan:S},null,2),'Plan copied');
  else if(m==='export')copyText(JSON.stringify(exportTrips(),null,2),'Trips copied for Trip Planner');
  else if(m==='undo')undo();else if(m==='redo')redo();
  else if(m==='reset'){commit(s=>Object.assign(s,DEFAULT()));notify('Defaults restored. Undo brings your plan back.')}
}
function exportTrips(){const P=plan();return {app:'leeway',year:S.year,trips:S.trips.map(t=>{const c=P.res.get(t.id);if(!c)return {name:t.name,placed:false};const per={};c.days.forEach(d=>{per[d.r]=(per[d.r]||0)+1});return {name:t.name,color:t.color,start:iso(c.s),end:iso(c.e),days:c.L,ftoHours:c.cost,countries:t.regions.map(x=>({country:RBY[x.id].name,city:RBY[x.id].city,days:per[x.id]||0}))}})}}
async function copyText(txt,msg){try{await navigator.clipboard.writeText(txt);notify(msg)}catch(e){notify("Couldn't copy here. Try Download a copy.",true)}}
const framed=(()=>{try{return window.self!==window.top}catch(e){return true}})();
function save(){
  const txt=JSON.stringify({app:'leeway',version:1,plan:S},null,2);
  if(framed){navigator.clipboard.writeText(txt).then(()=>{dirty=false;persist();renderSync();notify('Plan copied. Downloads are blocked in this preview, so paste it into a .json file.')},()=>notify("Saving needs the hosted version of Leeway.",true));return}
  try{const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([txt],{type:'application/json'}));a.download=`leeway-${S.year}.json`;document.body.appendChild(a);a.click();a.remove();dirty=false;persist();renderSync();notify(`Saved leeway-${S.year}.json`)}catch(e){notify("Couldn't save the file.",true)}
}
$('#fileIn').addEventListener('change',e=>{const f=e.target.files[0];if(!f)return;const rd=new FileReader();rd.onload=()=>{try{const j=JSON.parse(rd.result);const d=j.plan||j;if(!d||!Array.isArray(d.trips))throw 0;S=merge(d);dedupe(S);hist=[JSON.stringify(S)];hpos=0;dirty=true;persist();schedule();queueCloud();notify(`Opened ${f.name}`)}catch(err){notify("That file isn't a Leeway plan.",true)}};rd.readAsText(f);e.target.value=''});


/* ---------- cloud sync: Google sign-in + Firestore (the plan lives at users/{uid}/leeway/plan) ---------- */
const FB_CFG={apiKey:"AIzaSyCJOuEqj58C2n2D9-jM7yj9Ny8PFdDhTWw",authDomain:"leeway-74e90.firebaseapp.com",projectId:"leeway-74e90",storageBucket:"leeway-74e90.firebasestorage.app",messagingSenderId:"46363348274",appId:"1:46363348274:web:ac370ecadcdf1fc36ddb2b"};
const FBV='10.12.2',FBU=n=>`https://www.gstatic.com/firebasejs/${FBV}/firebase-${n}.js`;
let fb=null,user=null,cloud='',cloudTimer=null,lastCloud='',unsub=null,firstSnap=true;
async function fbInit(){
  try{
    const [A,Au,F]=await Promise.all([import(FBU('app')),import(FBU('auth')),import(FBU('firestore'))]);
    const app=A.initializeApp(FB_CFG);fb={Au,F,auth:Au.getAuth(app),db:F.getFirestore(app)};
    Au.onAuthStateChanged(fb.auth,u=>{user=u;onUser()});
  }catch(e){fb=null;renderAccount()}
}
const planRef=()=>fb.F.doc(fb.db,'users',user.uid,'leeway','plan');
function onUser(){
  if(unsub){unsub();unsub=null}
  if(!user){cloud='';renderAccount();renderSync();return}
  cloud='saving';firstSnap=true;renderAccount();renderSync();
  unsub=fb.F.onSnapshot(planRef(),snap=>{
    if(snap.metadata.hasPendingWrites)return;
    const data=snap.exists()?snap.data().data:null;
    if(firstSnap){firstSnap=false;
      if(data){if(data!==JSON.stringify(S)){S=merge(JSON.parse(data));dedupe(S);hist=[JSON.stringify(S)];hpos=0;persist();schedule();notify('Loaded your plan from your account')}lastCloud=data;dirty=false;cloud='saved';persist();renderSync()}
      else cloudSave();
      return}
    /* a change saved from another device */
    if(data&&data!==lastCloud&&data!==JSON.stringify(S)){S=merge(JSON.parse(data));hist.push(JSON.stringify(S));hpos=hist.length-1;lastCloud=data;dirty=false;persist();schedule();notify('Updated from another device')}
  },()=>{cloud='offline';renderSync()});
}
function queueCloud(){if(!user)return;cloud='saving';renderSync();clearTimeout(cloudTimer);cloudTimer=setTimeout(cloudSave,1200)}
function cloudSave(loud){
  if(!user||!fb)return;clearTimeout(cloudTimer);const json=JSON.stringify(S);
  if(json===lastCloud){cloud='saved';dirty=false;persist();renderSync();if(loud)notify('Saved to your account');return}
  cloud='saving';renderSync();
  fb.F.setDoc(planRef(),{data:json,app:'leeway',updatedAt:fb.F.serverTimestamp()}).then(()=>{lastCloud=json;cloud='saved';dirty=false;persist();renderSync();if(loud)notify('Saved to your account')},err=>{cloud='offline';renderSync();notify(err&&err.code==='permission-denied'?"Your account can't save yet. Check the Firestore rules.":"Couldn't reach your account. Changes stay in this browser.",true)});
}
async function signIn(){
  if(!fb){notify("Sign-in needs the hosted version of Leeway.",true);return}
  const p=new fb.Au.GoogleAuthProvider();
  try{await fb.Au.signInWithPopup(fb.auth,p)}catch(e){if(e&&/popup/.test(e.code||''))fb.Au.signInWithRedirect(fb.auth,p);else if(e&&e.code!=='auth/cancelled-popup-request')notify("Couldn't sign in.",true)}
}
function renderAccount(){
  const el=$('#acct');if(!el)return;
  if(!fb){el.innerHTML='';return}
  if(!user){el.innerHTML=`<button class="btn" id="signInBtn">Sign in</button>`;$('#signInBtn').onclick=signIn;return}
  const ini=esc((user.displayName||user.email||'?').trim()[0].toUpperCase());
  el.innerHTML=`<button class="av" id="avBtn" aria-haspopup="menu" aria-label="Account: ${esc(user.displayName||user.email||'')}" title="${esc(user.email||'')}">${user.photoURL?`<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`:ini}</button>`;
  const b=$('#avBtn');b.onclick=()=>{if(toggleOr(b))return;openPop(b,'cmenu',p=>{p.innerHTML=`<div class="acc-h"><span class="av big">${user.photoURL?`<img src="${esc(user.photoURL)}" alt="" referrerpolicy="no-referrer">`:ini}</span><span><b>${esc(user.displayName||'Signed in')}</b><small>${esc(user.email||'')}</small></span></div><div class="cm-sep"></div><button class="cm-act" role="menuitem" data-m="signout"><span>Sign out</span></button>`});
    pop.onclick=e=>{if(e.target.closest('[data-m="signout"]')){closePop(true);fb.Au.signOut(fb.auth).then(()=>notify('Signed out. Your plan stays saved in your account.'))}};
    pop.onkeydown=e=>{if(e.key==='Tab'){e.preventDefault();closePop(true)}}};
}

/* ---------- notice / sync / theme ---------- */
let nt;function notify(msg,bad){const n=$('#notice');n.textContent=msg;n.classList.toggle('bad',!!bad);n.classList.add('show');clearTimeout(nt);nt=setTimeout(()=>n.classList.remove('show'),bad?6000:3000)}
function renderSync(){
  const el=$('#sync');
  if(user){
    const C='<path d="M5 14.5h8.2a3.3 3.3 0 0 0 .4-6.6A4.6 4.6 0 0 0 4.8 9a2.8 2.8 0 0 0 .2 5.5Z"/>';
    const st={saved:[`${C}<path d="m7 11 1.6 1.6 3-3.1"/>`,'Saved','Plan saved to your account'],saving:[`${C}<path class="bob" d="M9 13V9.3m-1.6 1.5L9 9.2l1.6 1.6"/>`,'Saving…','Saving your plan to your account'],offline:[`${C}<path d="M3 3l12 12"/>`,'Offline',"Can't reach your account; changes are kept in this browser"]}[cloud||'saving'];
    el.innerHTML=`<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round">${st[0]}</svg><span>${st[1]}</span>`;
    el.classList.toggle('off',cloud==='offline');el.title=st[2];el.setAttribute('aria-label',st[2]);return}
  el.classList.remove('off');
  el.innerHTML=`<svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 2.5h6.5L14 6v9.5H4z"/><path d="M10.5 2.5V6H14"/><path d="m6.6 11 1.7 1.7 3.3-3.4"/></svg><span>Saved</span>`;
  const t='Saved in this browser as you go. Sign in to keep it in sync on every device.';el.title=t;el.setAttribute('aria-label',t);
}
const themeBtn=$('#themeBtn');
function syncThemeBtn(){const l=document.documentElement.dataset.theme==='light';const t=l?'Switch to dark mode':'Switch to light mode';themeBtn.title=t;themeBtn.setAttribute('aria-label',t)}
themeBtn.addEventListener('click',()=>{const r=document.documentElement;r.classList.add('theme-anim');if(r.dataset.theme==='light'){delete r.dataset.theme;try{localStorage.setItem('leeway-theme','dark')}catch(e){}}else{r.dataset.theme='light';try{localStorage.setItem('leeway-theme','light')}catch(e){}}syncThemeBtn();setTimeout(()=>r.classList.remove('theme-anim'),350)});
syncThemeBtn();
new ResizeObserver(()=>document.documentElement.style.setProperty('--headh',$('#top').offsetHeight+'px')).observe($('#top'));

/* ---------- rendering ---------- */
let rq;function schedule(){clearTimeout(rq);rq=setTimeout(render,0)}
let LP=null;
function render(){
  const fid=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.fid;
  build();const P=plan();LP=P;const SG=suggest(P);
  if(yAct<0){const st=[...P.res.values()].map(c=>dt(c.s)).filter(d=>d.getUTCFullYear()===Y).sort((a,b)=>a-b)[0];yAct=st?st.getUTCMonth():0}
  $('#yearSel').innerHTML=[Y-1,Y,Y+1,Y+2].filter(y=>y>=2026).map(y=>`<option value="${y}"${y===Y?' selected':''}>${y}</option>`).join('');
  $('#yrTitle').textContent=Y;
  renderLegend();renderSummary(P);renderYear(P);renderTrips(P);renderRules();renderSugs(SG,P);renderSync();
  $('#holCnt').textContent=HOLS.filter(h=>h.on).length;
  if(popKind==='hols'){const k=document.activeElement&&pop.contains(document.activeElement)?(document.activeElement.dataset.k||document.activeElement.dataset.v):null;fillHols(pop);placePop();const back=k&&pop.querySelector(`[data-k="${k}"],[data-v="${k}"]`);back&&back.focus({preventScroll:true})}
  if(fid){const el=document.querySelector(`[data-fid="${CSS.escape(fid)}"]`);el&&el.focus({preventScroll:true})}
  if(popAnchor&&!document.contains(popAnchor)){const f=popAnchor.dataset.fid,na=f&&document.querySelector(`[data-fid="${CSS.escape(f)}"]`);if(na){popAnchor=na;na.setAttribute('aria-expanded','true');placePop()}else closePop()}
}
/* which trip each holiday falls in, and the PTO/FTO hours it saves (what that weekday would have cost) */
function holUse(P){const m=new Map();HOLS.forEach(h=>{if(!h.on)return;for(const t of S.trips){const c=P.res.get(t.id);if(c&&h.i>=c.s&&h.i<=c.e){m.set(h.k,{h,t,c,saves:+S.hours[wd(h.i)]||0});break}}});return m}
const STAR='<svg viewBox="0 0 12 12" width="11" height="11" aria-hidden="true"><path fill="currentColor" d="M6 .8l1.6 3.4 3.7.4-2.8 2.5.8 3.7L6 8.9 2.7 10.8l.8-3.7L.7 4.6l3.7-.4z"/></svg>';
function renderLegend(){
  /* same order as the calendar: earliest trip first, unplaced trips last */
  const st=t=>{const c=LP&&LP.res.get(t.id);return c?c.s:1e9};
  $('#legend').innerHTML=[...S.trips].sort((a,b)=>st(a)-st(b)).map(t=>`<span class="chip" data-tid="${t.id}"><button class="sw" style="--c:${t.color}" data-act="color" data-fid="lg:${t.id}" aria-label="Color for ${esc(shownName(t))}"></button><button class="cn" data-act="jump">${esc(shownName(t))}</button></span>`).join('');
}
function renderSummary(P){
  const sp=S.spent,used=P.hours+sp,tg=S.target,over=used-tg,mx=Math.max(tg,used)||1;
  $('#summary').innerHTML=`<div class="stats">
   <div class="st"><div class="k">Trips placed</div><div class="v">${P.res.size}<small>of ${S.perYear}</small></div></div>
   <div class="st"><div class="k">Days away</div><div class="v">${P.days}<small>days</small></div></div>
   <div class="st"><div class="k">PTO/FTO used</div><div class="v">${Math.round(used)}<small>of ${tg} h</small></div>${sp?`<div class="k" style="margin-top:2px">${Math.round(sp)} h spent · ${Math.round(P.hours)} h planned</div>`:''}</div>
   <div class="st"><div class="k">${over>0?'Over target':'Left to use'}</div><div class="v${over>0?' over':''}">${over>0?'+':''}${Math.round(Math.abs(over))}<small>h</small></div></div></div>
   <div class="mlab"><span>0 h</span><div class="meter" role="img" aria-label="${Math.round(used)} of ${tg} PTO/FTO hours used, ${Math.round(sp)} already spent"><div class="f" style="width:${Math.min(used,tg)/mx*100}%"></div>${sp?`<div class="sp" style="width:${Math.min(sp,mx)/mx*100}%" title="${Math.round(sp)} h already spent"></div>`:''}${over>0?`<div class="o" style="left:${tg/mx*100}%;width:${over/mx*100}%"></div>`:''}<div class="tg" style="left:${tg/mx*100}%"></div></div><span>Target ${tg} h</span></div>`;
}
/* weekday letters under the 1–31 header follow the month row you point at */
let yAct=-1,YROWS=[];
function paintWeekdays(){
  const [yy,m]=YROWS[yAct]||YROWS[0];const nd=new Date(Date.UTC(yy,m+1,0)).getUTCDate();
  $$('#yearTile .wl').forEach(el=>{const d=+el.dataset.d;if(d>nd){el.textContent='';el.className='wl';return}const w=new Date(Date.UTC(yy,m,d)).getUTCDay();el.textContent=['S','M','T','W','Th','F','S'][w];el.className='wl'+(w===0||w===6?' we':'')});
  const lab=$('#yearTile .wlab');if(lab)lab.textContent=MON[m];
  $$('#yearTile .ml').forEach(el=>el.classList.toggle('on',+el.dataset.row===yAct));
}
function shadeArr(){
  const s=S.shade;if(!s)return null;
  if(s.startsWith('r:')&&RBY[s.slice(2)])return regScores(s.slice(2));
  if(s.startsWith('t:')){const t=S.trips.find(x=>x.id===s.slice(2));if(!t||!t.regions.length)return null;const W=t.regions.reduce((a,x)=>a+x.ideal,0),a=new Float32Array(LAST+1);t.regions.forEach(x=>{const r=regScores(x.id);for(let i=0;i<=LAST;i++)a[i]+=r[i]*x.ideal/W});return a}
  return null;
}
function renderYear(P){
  const byDay=new Map();
  S.trips.forEach(t=>{const c=P.res.get(t.id);if(c)for(let i=c.s;i<=c.e;i++)byDay.set(i,{t,c})});
  const sh=shadeArr();
  const opts=`<option value="">Nothing</option>${S.trips.length?`<optgroup label="Trips">${S.trips.map(t=>`<option value="t:${t.id}" data-c="${t.color}">${esc(t.name)}</option>`).join('')}</optgroup>`:''}${[...new Set(REGIONS.map(r=>r.cont))].map(c=>`<optgroup label="${esc(c)}">${REGIONS.filter(r=>r.cont===c).map(r=>`<option value="r:${r.id}">${esc(r.name===r.city?r.name:r.name+' · '+r.city)}</option>`).join('')}</optgroup>`).join('')}`;
  const rows=[];for(let m=0;m<12;m++)rows.push([Y,m]);rows.push([Y+1,0]);
  if(!(yAct>=0&&yAct<rows.length))yAct=0;
  let g='<span></span>';for(let d=1;d<=31;d++)g+=`<span class="dn">${d}</span>`;
  g+='<span class="wlab" aria-hidden="true"></span>';for(let d=1;d<=31;d++)g+=`<span class="wl" data-d="${d}"></span>`;
  for(const [yy,m] of rows){
    const nd=new Date(Date.UTC(yy,m+1,0)).getUTCDate(),extra=yy!==Y;
    const ri=rows.findIndex(r=>r[0]===yy&&r[1]===m);
    g+=`<span class="ml" data-row="${ri}">${MON[m]}${extra?' ’'+String(yy).slice(2):''}</span>`;
    for(let d=1;d<=31;d++){
      const i=Math.round((Date.UTC(yy,m,d)-Date.UTC(Y,0,1))/MS);
      if(d>nd||i>LAST){g+=`<span class="dc nx" data-row="${ri}"></span>`;continue}
      const w=wd(i),c=['dc'],h=HSET.get(i),tr=byDay.get(i);let st='',tip=`${fmt(i)} · ${HRS[i]?HRS[i]+' h workday':h?'holiday':'off'}`;
      if(w===0||w===6)c.push('we');else if(S.hours[w]&&S.hours[w]<8)c.push('hf');
      if(h){c.push('ho');tip+=` · ${h.name}`}
      if(tr&&h)c.push('hs');
      if(tr){c.push('tr');st=`--c:${tr.t.color};--ink:${ink(tr.t.color)}`;const fto=HRS[i]>0&&!(tr.c.freeFri&&i===tr.c.s);if(fto)c.push('fto');tip+=` · ${tr.t.name}${fto?' (PTO/FTO)':''}`}
      else if(sh){c.push('sh');st=`--s:${scol(sh[i])}`;tip+=` · season ${Math.round(sh[i])}`}
      g+=`<span class="${c.join(' ')}"${st?` style="${st}"`:''} title="${esc(tip)}" data-row="${ri}"${tr?` data-tid="${tr.t.id}" data-act="jump"`:''}></span>`;
    }
  }
  $('#yearTile').innerHTML=`<div class="yhead"><span class="lab">Shade by season of</span><span class="fsw"><select class="fs" data-act="shade" data-fid="y:shade" aria-label="Shade the calendar by season">${opts}</select></span>
   <div class="ykey"><span><i style="box-shadow:inset 0 0 0 1.5px var(--fg)"></i>Holiday</span><span><i style="background:var(--fg);color:var(--pos);font-size:9px;line-height:12px;text-align:center">★</i>Holiday in a trip</span><span><i style="background:var(--muted)"><b style="position:absolute;left:4px;top:4px;width:4px;height:4px;border-radius:50%;background:var(--panel)"></b></i>PTO/FTO day</span>${sh?`<span><i style="background:linear-gradient(90deg,${scol(0)},${scol(50)},${scol(100)});width:36px"></i>Poor → great season</span>`:''}</div></div>
   <div class="yscroll"><div class="yg" role="img" aria-label="Year calendar with planned trips">${g}</div></div>`;
  $('#yearTile select').value=S.shade||'';
  YROWS=rows;paintWeekdays();
  const yg=$('#yearTile .yg');
  yg.addEventListener('pointerover',e=>{const c=e.target.closest('[data-row]');if(c&&+c.dataset.row!==yAct){yAct=+c.dataset.row;paintWeekdays()}});
}
const LOCKI='<svg viewBox="0 0 16 16" width="13" height="13" aria-hidden="true"><rect x="3" y="7" width="10" height="7.5" rx="2" fill="currentColor"/><path d="M5.2 7V5.2a2.8 2.8 0 0 1 5.6 0V7" fill="none" stroke="currentColor" stroke-width="1.6"/></svg>';
/* a country's best months: those within 8 points of its top month, shown as ranges (Nov–Mar wraps the new year) */
function bestMonths(arr){const top=Math.max(...arr),set=new Set(arr.map((v,m)=>v>=top-8?m:-1).filter(m=>m>=0));
  if(set.size===12)return {set,label:'all year'};
  const start=[...set].filter(m=>!set.has((m+11)%12)),out=[];
  for(const a of start){let b=a;while(set.has((b+1)%12))b=(b+1)%12;out.push(a===b?MON[a]:MON[a]+'–'+MON[b])}
  return {set,label:out.join(', ')};
}
function renderTrips(P){
  /* earliest trip first, latest last; trips that can't be placed go at the end */
  const st=t=>{const c=P.res.get(t.id);return c?c.s:1e9};
  const html=[...S.trips].sort((a,b)=>st(a)-st(b)).map(t=>{
    const tier=t.regions.length?tripTier(t):null,c=P.res.get(t.id),[mn,mx]=t.regions.length?lens(t):[t.min||4,t.max||7];
    const chips=countriesOf(t).map(n=>{const ks=t.regions.map((x,k)=>k).filter(k=>RBY[t.regions[k].id].name===n),st=ks.map(k=>t.regions[k]);
      const ess=st.reduce((a,x)=>a+x.ess,0),ide=st.reduce((a,x)=>a+x.ideal,0),got=c?ks.reduce((a,k)=>a+c.per[k],0):null;
      let sc=null;if(c){let su=0,nn=0;for(const d of c.days)if(!d.travel&&RBY[d.r].name===n){su+=d.sc;nn++}sc=nn?Math.round(su/nn):null}
      const est=st.some(x=>!DAYS[x.id][3]),cov=st.map(x=>DAYS[x.id][2]).join(' · ');
      return `<span class="rchip" style="--pc:${sc!=null?scol(sc):'var(--faint)'}" title="${esc(cov)} · ${ess===ide?ide:ess+'–'+ide} days needed${est?' (estimate)':''}${sc!=null?' · season '+sc:''}"><i class="dot"></i>${esc(n)}<span class="stp"><button data-act="dec" data-n="${esc(n)}" data-fid="${t.id}:dec:${esc(n)}"${t.lock?' disabled':''} aria-label="Fewer days in ${esc(n)}">−</button><b title="${got!=null?got+' days planned, '+(ess===ide?ide:ess+'–'+ide)+' needed':''}">${got!=null&&got<ide?got+'/':''}${got!=null&&got>ide?got:ide}d</b><button data-act="inc" data-n="${esc(n)}" data-fid="${t.id}:inc:${esc(n)}"${t.lock?' disabled':''} aria-label="More days in ${esc(n)}">+</button></span><button class="cx" data-act="rmreg" data-n="${esc(n)}" data-fid="${t.id}:rm:${esc(n)}"${t.lock?' disabled':''} aria-label="Remove ${esc(n)}">×</button></span>`}).join('');
    const [am,ax]=t.regions.length?autoLens(t):[0,0];
    const lenOpts_unused=(v,auto)=>`<option value="0"${!v?' selected':''}>Auto${auto?' ('+auto+')':''}</option>`+Array.from({length:44},(_,k)=>k+2).map(n=>`<option value="${n}"${n===v?' selected':''}>${n}</option>`).join('');
    let win='';
    if(!t.regions.length)win=`<div class="empty">Add a country to place this trip.</div>`;
    else if(!c)win=`<div class="empty">No window fits with the current rules. Less space between trips, a lower minimum length or fewer countries gives it more room.</div>`;
    else{
      const hols=HOLS.filter(h=>h.on&&h.i>=c.s&&h.i<=c.e).map(h=>{const sv=+S.hours[wd(h.i)]||0;return `<span class="hb used" title="${esc(h.name)} falls inside this trip and saves ${sv} h of PTO/FTO">${STAR}${esc(h.name)}<small>${fmt(h.i)} · saves ${sv} h</small></span>`}).join('');
      const marks=HOLS.filter(h=>h.on&&h.i>=c.s&&h.i<=c.e).map(h=>`<i class="hmark" style="left:${((h.i-c.s)+.5)/c.L*100}%" title="${esc(h.name)} · ${fmt(h.i)}">${STAR}</i>`).join('');
      const segs=[];let cur=null;for(const d of c.days){const key=d.travel?'_tv':RBY[d.r].name;if(!cur||cur.key!==key){cur={key,n:0,sum:0,tv:d.travel,cities:[]};segs.push(cur)}cur.n++;cur.sum+=d.sc;if(!d.travel&&!cur.cities.includes(RBY[d.r].city))cur.cities.push(RBY[d.r].city)}
      const segH=segs.map(s=>s.tv?`<div class="seg tv" style="flex:${s.n}" title="Travel day">✈︎</div>`:`<div class="seg" style="flex:${s.n};background:${scol(s.sum/s.n)};color:${'#000'}" title="${esc(s.key)} (${esc(s.cities.join(', '))}) · ${s.n} days · season ${Math.round(s.sum/s.n)}">${esc(s.key)} · ${s.n}d</div>`).join('');
      const W=t.regions.reduce((a,x)=>a+x.ideal,0),mon=Array.from({length:12},(_,m)=>t.regions.reduce((a,x)=>a+mScore(RBY[x.id],m)*x.ideal/W,0));
      const ms=new Set();for(let i=c.s;i<=c.e;i++){const d=dt(i);if(d.getUTCFullYear()===Y)ms.add(d.getUTCMonth())}
      win=`<div class="win"><div class="wd">${fmt(c.s)}<span>→</span>${fmt(c.e)}</div>
        <div class="wm"><span class="m"><b>${c.L}</b> days</span><span class="m"><b>${Math.round(c.cost)}</b> h PTO/FTO</span><span class="m"><b>${Math.round(c.season)}</b> season</span>${c.freeFri?`<span class="m">Leaves Fri after 2 pm</span>`:''}</div>
        ${hols?`<div class="hbs">${hols}</div>`:''}
        <div class="segw"><div class="segs">${segH}</div>${marks}</div>
        <div class="mstrip" aria-label="Season score by month">${mon.map((v,m)=>`<div class="${ms.has(m)?'on':''}" style="--s:${scol(v)};--ink:#000" title="${MONL[m]}: ${Math.round(v)}">${MON[m][0]}</div>`).join('')}</div>
        <div class="bests" aria-label="Best months for each country">${countriesOf(t).map(n=>{const st=t.regions.filter(x=>RBY[x.id].name===n),w=st.reduce((a,x)=>a+x.ideal,0)||1,arr=Array.from({length:12},(_,m)=>st.reduce((a,x)=>a+mScore(RBY[x.id],m)*x.ideal/w,0));const b=bestMonths(arr);
          return `<div class="brow"><div class="bn"><b>${esc(n)}</b><span>Best ${esc(b.label)}</span></div><div class="mstrip mini">${arr.map((v,m)=>`<div class="${ms.has(m)?'on':''}${b.set.has(m)?' best':''}" style="--s:${scol(v)};--ink:#000" title="${esc(n)} in ${MONL[m]}: ${Math.round(v)}${b.set.has(m)?' · best':''}">${MON[m][0]}</div>`).join('')}</div></div>`}).join('')}</div>
        <div class="mkey"><i aria-hidden="true"></i><span><b>Green</b> ideal temps and dry · <b>Yellow</b> a bit too warm, cool or wet · <b>Red</b> too hot or cold, very rainy, or storm season</span></div></div>`;
    }
    const lk=t.lock;
    const D=lk?' disabled':'';
    return `<article class="trip${lk?' locked':''}" id="trip-${t.id}" data-tid="${t.id}" style="--tc:${t.color};--lkink:${ink(t.color)}">
      <div class="th"><button class="sw big" style="--c:${t.color}" data-act="color" data-fid="${t.id}:color" aria-label="Trip color"></button>
        <input class="ie" value="${esc(shownName(t))}" data-act="name" data-fid="${t.id}:name" aria-label="Trip name">
        ${tier?`<span class="tier" title="Body toll ${tripToll(t)} (flight hours plus time-zone shift)">${TIER[tier].label} · ${TIER[tier].min}+ days</span>`:''}
        ${lk?`<span class="lockb" title="Locked: rules and other trips won't move it">${LOCKI}Locked</span>`:''}<button class="x" data-act="del" data-fid="${t.id}:del" aria-label="Remove trip"${D}>×</button></div>
      <div class="opts"><span class="g">Continent <span class="fsw"><select class="fs" data-act="cont" data-fid="${t.id}:cont" aria-label="Continent for this trip"${D}><option value=""${!t.cont?' selected':''}>Any</option>${CONTS.map(n=>`<option${n===t.cont?' selected':''}>${n}</option>`).join('')}</select></span></span>${t.cont?`<button class="btn sm" data-act="combo" data-fid="${t.id}:combo"${D} title="Swap in the next-best mix of countries from ${esc(t.cont)}">Another combo</button>`:''}</div>
      <div class="regs">${chips}<button class="btn sm" data-act="addreg" data-fid="${t.id}:addreg" aria-haspopup="listbox"${D}>+ Country</button></div>
      <div class="opts"><span class="g">Dates <button class="datebtn" data-act="ds" data-fid="${t.id}:ds" aria-haspopup="dialog"${D}${!t.regions.length?' disabled':''} title="${t.fixed?'Start date you picked':'Start date the planner picked'}">${c?fmt(c.s):'Start'}</button><span class="dash">–</span><button class="datebtn" data-act="de" data-fid="${t.id}:de" aria-haspopup="dialog"${D}${!t.regions.length?' disabled':''} title="${t.fixed?'End date you picked':'End date the planner picked'}">${c?fmt(c.e):'End'}</button>${c?`<span class="dn tn">(${c.L} days)</span>`:''}</span>
        ${t.fixed&&!lk?`<button class="btn sm ghost" data-act="dauto" data-fid="${t.id}:dauto" title="Let the planner pick the dates again">Auto dates</button>`:''}
        <button class="btn sm" data-act="redate" data-fid="${t.id}:redate"${!c||lk?' disabled':''} title="Show the next-best dates for this trip">Other dates</button>
        <button class="btn sm lockbtn" data-act="lock" data-fid="${t.id}:lock" aria-pressed="${lk?'true':'false'}"${!lk&&!c?' disabled':''} title="${lk?'Unlock so rules and other trips can move it again':'Freeze these dates, days and hours'}">${LOCKI}${lk?'Locked':'Lock trip'}</button></div>
      ${c&&c.cost>allotFTO()?`<div class="caution" role="note">Above the recommended PTO/FTO request: ${Math.round(c.cost)} h of ${allotFTO()} h</div>`:''}
      ${win}${t.regions.length?`<div class="srcs">${(()=>{const seen=new Map();t.regions.forEach(x=>{const k=DAYS[x.id][3];if(k&&!seen.has(k))seen.set(k,SRC[k])});const est=[...new Set(t.regions.filter(x=>!DAYS[x.id][3]).map(x=>RBY[x.id].name))];return [...seen.values()].map(([n,u])=>`<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(' · ')+(est.length?`${seen.size?' · ':''}<span>Estimated: ${esc(est.join(', '))}</span>`:'')})()}</div>`:''}</article>`;
  }).join('');
  $('#trips').innerHTML=(html||`<div class="tile empty">No trips yet. Add one, or let the suggestions below fill the year.</div>`)+`<button class="btn addtrip" data-act="addtrip" data-fid="addtrip">+ Add trip</button>`;
}
function avgFor(c,id){let s=0,n=0;for(const d of c.days)if(d.r===id&&!d.travel){s+=d.sc;n++}return n?s/n:regScores(id)[c.s]}
function renderRules(){
  const deg=Array.from({length:12},(_,k)=>50+k*5);
  $('#rules').innerHTML=`
   <div class="rg"><div class="rh">PTO/FTO</div>
     <div class="row"><span class="g" style="display:inline-flex;align-items:center;gap:8px"><span class="l">Target</span><input type="number" class="fld num tn" min="0" max="3000" step="1" value="${S.target}" data-act="target" data-fid="r:target" aria-label="PTO/FTO target in hours"><span class="u" style="margin:0">h</span></span><span class="g" style="display:inline-flex;align-items:center;gap:8px"><span class="l">Spent</span><input type="number" class="fld num tn" min="0" max="3000" step="0.5" value="${S.spent}" data-act="spent" data-fid="r:spent" aria-label="PTO/FTO hours already used this year" title="PTO/FTO you've already used this year"><span class="u" style="margin:0">h</span></span></div>
     <div class="row"><span class="l">Trips per year</span><span class="fsw"><select class="fs tn" data-act="perYear" data-fid="r:perYear" aria-label="Trips per year">${[1,2,3,4,5,6].map(n=>`<option${n===S.perYear?' selected':''}>${n}</option>`).join('')}</select></span></div>
     <div class="row"><span class="l">Space between trips</span><span class="fsw"><select class="fs" data-act="gap" data-fid="r:gap" aria-label="Space between trips">${[7,14,21,28,42,56].map(n=>`<option value="${n}"${n===S.gap?' selected':''}>${n/7} week${n>7?'s':''}</option>`).join('')}</select></span></div>
     <div class="row"><span class="l">PTO/FTO per trip</span><span class="fsw"><select class="fs tn" data-act="tripFTO" data-fid="r:tripFTO" aria-label="Recommended PTO/FTO per trip">${[0,40,48,56,64,72,80,88,96,104,120,140,160].map(n=>`<option value="${n}"${n===S.tripFTO?' selected':''}>${n?n+' h':'Auto ('+allotFTO()+' h)'}</option>`).join('')}</select></span></div>
     <div class="row"><span class="l">Countries per trip</span><span class="fsw"><select class="fs tn" data-act="perTrip" data-fid="r:perTrip" aria-label="Countries per suggested trip">${[1,2,3,4].map(n=>`<option${n===S.perTrip?' selected':''}>${n}</option>`).join('')}</select></span></div></div>
   <div class="rg"><div class="rh">Work week</div>
     <div class="wk">${WDS.map((d,k)=>`<label>${d[0]}<input type="number" class="fld tn" min="0" max="24" step="0.5" value="${S.hours[k]}" data-act="hours" data-k="${k}" data-fid="r:h:${k}" aria-label="${d} hours"></label>`).join('')}</div>
     <label class="ckl" title="Turn on if you work a short Friday and can fly out that afternoon: a trip that starts on a Friday then costs no PTO/FTO for that day"><input type="checkbox" class="ck" data-act="freeFri" data-fid="r:freeFri"${S.freeFri?' checked':''}>Friday afternoon departure is free</label></div>
   <div class="rg"><div class="rh">Season</div>
     <div class="sl"><input type="range" class="rng" min="0" max="100" step="5" value="${S.wWeather}" data-act="wWeather" data-fid="r:wW" aria-label="Weigh days off against weather"><div class="ends"><span>More days off</span><b id="wWv">${S.wWeather}% weather</b><span>Better weather</span></div></div>
     <div class="sl"><input type="range" class="rng" min="0" max="100" step="5" value="${S.wRain}" data-act="wRain" data-fid="r:wR" aria-label="Weigh temperature against rain"><div class="ends"><span>Temperature</span><b id="wRv">${S.wRain}% rain</b><span>Rain &amp; typhoons</span></div></div>
     <div class="row"><span class="l">Weather history</span><span class="fsw"><select class="fs" data-act="climYears" data-fid="r:cy" aria-label="Years of weather history">${[1,3,5].map(n=>`<option value="${n}"${n===S.climYears?' selected':''}>Last ${n} year${n>1?'s':''}</option>`).join('')}</select></span></div>
     <div class="row"><span class="l clim">${esc(climStatus())}</span><button class="btn sm" data-act="climRefresh" data-fid="r:cref"${climState.busy?' disabled':''}>Refresh</button></div>
     <div class="row"><span class="l">Ideal daytime high</span><span class="g" style="display:inline-flex;gap:6px;align-items:center"><span class="fsw"><select class="fs tn" data-act="tLo" data-fid="r:tLo" aria-label="Lowest ideal high">${deg.map(n=>`<option value="${n}"${n===S.tLo?' selected':''}>${n}°F</option>`).join('')}</select></span>–<span class="fsw"><select class="fs tn" data-act="tHi" data-fid="r:tHi" aria-label="Highest ideal high">${deg.map(n=>`<option value="${n}"${n===S.tHi?' selected':''}>${n}°F</option>`).join('')}</select></span></span></div>
     <p class="sdef"><b>Better weather</b> means daytime highs inside your ideal range and little rain. Each month scores 0–100: it drops 6 points for every °F outside the range, rain above about 60 mm a month pulls it down (300 mm or more scores 0), and typhoon or hurricane months lose 30 more. The top slider sets how much weather counts against getting more days off; the second sets temperature against rain.</p></div>
   <div class="rg"><div class="rh">Already visited</div>
     <div class="vis">${S.visited.map(v=>`<span class="chip">${esc(RBY[v].name===RBY[v].city?RBY[v].name:RBY[v].name+' · '+RBY[v].city)}<button data-act="visrm" data-v="${v}" data-fid="r:vis:${v}" aria-label="Remove ${esc(RBY[v].city)} from visited">×</button></span>`).join('')}<button class="btn sm" data-act="visadd" data-fid="r:visadd" aria-haspopup="listbox">+ Add</button></div></div>
   <div class="credit">Weather data by <a href="https://open-meteo.com/" target="_blank" rel="noopener">Open-Meteo.com</a></div>`;
}
let LSG=null;
function renderSugs(SG,P){
  LSG=SG;const list=SG.list;
  const sc=$('#sugCont');sc.innerHTML=`<option value=""${!sugCont?' selected':''}>Any continent</option>`+CONTS.map(n=>`<option${n===sugCont?' selected':''}>${n}</option>`).join('');
  const need=Math.max(0,S.perYear-S.trips.length);
  $('#sugFill').innerHTML=need&&list.length?`<button class="btn pri" data-act="fill" data-fid="s:fill" title="Add the best suggestions until you have ${S.perYear} trips">Fill the year</button>`:'';
  $('#sugs').innerHTML=list.length?list.map(x=>{const c=x.c;const over=c.cost-Math.max(0,SG.left);const ess=x.t.regions.reduce((a,y)=>a+y.ess,0),ide=x.t.regions.reduce((a,y)=>a+y.ideal,0),big=c.cost>allotFTO();return `<article class="sug" data-countries="${esc(x.names.join('|'))}">
    <div><div class="sn">${esc(x.names.join(', '))}</div><div class="sm">${esc([...new Set(x.g.map(C=>C.regs[0].cont))].join(' · '))}</div></div>
    <div class="toll" title="Flight hours plus time-zone shift"><span>Body toll</span><span class="tb"><i style="width:${x.toll/MAXTOLL*100}%"></i></span><b>${x.toll}</b></div>
    <div class="sd">${fmt(c.s)} → ${fmt(c.e)}</div>
    <div class="wm"><span class="m"><b>${c.L}</b> days</span><span class="m" title="Researched days on the ground">${ess===ide?ide:ess+'–'+ide} needed</span><span class="m"><b>${Math.round(c.cost)}</b> h</span><span class="m"><b>${Math.round(c.season)}</b> season</span><span class="m">${TIER[tripTier(x.t)].label}</span>${!x.fits?`<span class="m warn">+${Math.round(over)} h over</span>`:''}</div>
    ${big?`<div class="caution" style="margin-top:-4px">Above the recommended PTO/FTO request: ${Math.round(c.cost)} h of ${allotFTO()} h</div>`:''}
    <div class="sact"><button class="btn" data-act="sadd" data-fid="s:add:${esc(x.names.join('|'))}">Add to plan</button></div></article>`}).join(''):`<div class="tile empty">No open windows left with the current rules.</div>`;
}

$('#sugRefresh').addEventListener('click',()=>{if(LSG)LSG.list.forEach(x=>sugShown.add(gkey(x.g)));sugSeed++;renderSugs(suggest(LP),LP)});
$('#sugCont').addEventListener('change',e=>{sugCont=e.target.value;sugShown.clear();renderSugs(suggest(LP),LP)});

/* ---------- actions ---------- */
/* what a locked trip ignores: everything that would change its countries, days or dates */
const FROZEN=new Set(['ds','de','dauto','redate','del','inc','dec','rmreg','addreg','cont','combo','min','max','ls','le']);
const tripOf=el=>{const a=el.closest('[data-tid]');return a&&S.trips.find(t=>t.id===a.dataset.tid)};
const tIdx=t=>S.trips.indexOf(t);
function countryItems(exclude,cont){const out=[];for(const ct of [...new Set(REGIONS.map(r=>r.cont))]){const cs=COUNTRIES.filter(C=>C.regs[0].cont===ct&&!exclude.includes(C.name)&&(!cont||contOfC(C)===cont));if(!cs.length)continue;out.push({group:ct});cs.forEach(C=>{const e=C.regs.reduce((a,r)=>a+DAYS[r.id][0],0),i=C.regs.reduce((a,r)=>a+DAYS[r.id][1],0);out.push({v:C.name,label:C.name,sub:`${e===i?i:e+'–'+i} days`})})}return out}
function regionItems(exclude){const out=[];for(const c of [...new Set(REGIONS.map(r=>r.cont))]){const rs=REGIONS.filter(r=>r.cont===c&&!exclude.includes(r.id));if(!rs.length)continue;out.push({group:c});rs.forEach(r=>out.push({v:r.id,label:r.name===r.city?r.name:`${r.name} · ${r.city}`,sub:TIER[r.tier].label}))}return out}
function tripFromCountries(names){const regs=names.flatMap(n=>CBY[n].regs.filter(r=>!S.visited.includes(r.id)));const usedC=new Set(S.trips.map(t=>t.color));const t={id:uid(),name:'',nameAuto:true,color:PAL.find(c=>!usedC.has(c))||PAL[S.trips.length%PAL.length],regions:regs.map(r=>stopFor(r.id)),min:0,max:0,lock:null};t.name=tripName(t);return t}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');if(!b||b.tagName==='SELECT'||b.tagName==='INPUT')return;
  const act=b.dataset.act,t=tripOf(b),i=t?tIdx(t):-1;
  if(t&&t.lock&&FROZEN.has(act))return;
  if(act==='jump'&&t){const el=$('#trip-'+t.id);el&&el.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth',block:'start'})}
  else if(act==='color'&&t)openColor(b,t.color,t.name,(c,live)=>commit(s=>{s.trips[i].color=c}));
  else if(act==='redate'&&t){const c=LP&&LP.res.get(t.id);if(!c)return;let wrap=false;
    commit(s=>{const tt=s.trips[i];delete tt.fixed;const sig=avoidSig(tt);const prev=tt.avoidSig===sig&&tt.avoid?tt.avoid:[];tt.avoid=[...prev,[iso(c.s),iso(c.e)]];tt.avoidSig=sig;
      const all=candsAll(tt),av=tt.avoid.map(([a,b])=>[fromIso(a),fromIso(b)]);if(!all.some(x=>!av.some(([a,b])=>x.s<=b&&x.e>=a))){tt.avoid=[];wrap=true}});
    notify(wrap?`No other dates left for ${shownName(t)}, back to the best ones`:`Showing the next-best dates for ${shownName(t)}`)}
  else if((act==='ds'||act==='de')&&t){const c=LP&&LP.res.get(t.id);const s0=c?c.s:Math.max(START,0),e0=c?c.e:s0+lens(t)[0]-1;
    openCal(b,{value:act==='ds'?s0:e0,min:act==='ds'?START:s0,max:act==='ds'?DIY-1:Math.min(LAST,s0+59),rs:s0,re:e0,
      hint:act==='ds'?'Pick the day you leave. The trip keeps its length.':'Pick the day you get home.',
      onPick:v=>commit(s=>{const tt=s.trips[i];let a=s0,z=e0;if(act==='ds'){z=Math.min(LAST,v+(e0-s0));a=v}else z=Math.max(v,s0);tt.fixed={s:iso(a),e:iso(z)}})})}
  else if(act==='dauto'&&t){commit(s=>{delete s.trips[i].fixed});notify(`The planner picks dates for ${shownName(t)} again`)}
  else if(act==='lock'&&t){const c=LP&&LP.res.get(t.id);if(!t.lock&&!c)return;
    commit(s=>{s.trips[i].lock=t.lock?null:{s:iso(c.s),e:iso(c.e),per:c.per.slice(),cost:c.cost,freeFri:!!c.freeFri}});
    notify(t.lock?`${shownName(t)} is locked. Rules and other trips won't move it.`:`${shownName(t)} is unlocked`)}
  else if(act==='del'&&t){commit(s=>{s.trips.splice(i,1);if(s.shade==='t:'+t.id)s.shade=''});notify(`Removed ${t.name}. Undo brings it back.`)}
  else if(act==='inc'||act==='dec'){const n=b.dataset.n;commit(s=>{const st=s.trips[i].regions.filter(x=>RBY[x.id].name===n);if(!st.length)return;
      /* + goes to the stop furthest below its researched length; − comes off the stop with the most days */
      const x=act==='inc'?st.reduce((a,y)=>(y.ideal/DAYS[y.id][1])<(a.ideal/DAYS[a.id][1])?y:a):st.reduce((a,y)=>y.ideal>a.ideal?y:a);
      if(act==='dec'&&st.reduce((a,y)=>a+y.ideal,0)<=1)return;
      x.ideal=Math.max(1,Math.min(60,x.ideal+(act==='inc'?1:-1)));if(x.ess>x.ideal)x.ess=x.ideal;if(act==='inc'&&x.ess<DAYS[x.id][0])x.ess=Math.min(x.ideal,DAYS[x.id][0])})}
  else if(act==='rmreg'){const n=b.dataset.n;commit(s=>{const tt=s.trips[i];tt.regions=tt.regions.filter(x=>RBY[x.id].name!==n);if(tt.nameAuto)tt.name=tripName(tt)})}
  else if(act==='addreg'&&t)openList(b,countryItems(S.trips.flatMap(x=>countriesOf(x)),t.cont),null,v=>commit(s=>{const tt=s.trips[i];COUNTRIES.find(C=>C.name===v).regs.forEach(r=>tt.regions.push(stopFor(r.id)));if(tt.nameAuto||/^New trip/.test(tt.name)){tt.nameAuto=true;tt.name=tripName(tt)}}));
  else if(act==='addtrip'){commit(s=>{const usedC=new Set(s.trips.map(x=>x.color));s.trips.push({id:uid(),name:'New trip',nameAuto:true,color:PAL.find(c=>!usedC.has(c))||PAL[0],regions:[],min:0,max:0,lock:null})});setTimeout(()=>{const last=$$('.trip').pop();const cs=last&&last.querySelector('select[data-act="cont"]');if(cs){cs.focus();openSelect(cs)}},30)}
  else if(act==='climRefresh')fetchClimate(true);
  else if(act==='combo'&&t){const others=S.trips.filter(x=>x.id!==t.id).flatMap(x=>countriesOf(x)).sort().join('|');const cc=comboCache[t.id];if(!cc||cc.cont!==t.cont||cc.others!==others){comboCache[t.id]={cont:t.cont,others,list:combosFor(t.id,t.cont),idx:-1}}const c2=comboCache[t.id];const cur=countriesOf(t).slice().sort().join('|');let n=c2.list.findIndex(x=>x.names.slice().sort().join('|')===cur);if(!applyCombo(i,n+1))notify(`No other mixes left in ${t.cont}`,true);else notify(`${c2.idx+1} of ${c2.list.length} mixes for ${t.cont}`)}
  else if(act==='shiftv')commit(s=>{s.shift=b.dataset.v});
  else if(act==='visrm'){const v=b.dataset.v;commit(s=>{s.visited=s.visited.filter(x=>x!==v)})}
  else if(act==='visadd')openList(b,regionItems(S.visited),null,v=>commit(s=>{s.visited.push(v)}));
  else if(act==='sadd'){const ns=b.closest('[data-countries]').dataset.countries.split('|');commit(s=>{s.trips.push(tripFromCountries(ns))});notify(`Added ${ns.join(', ')} to your plan`)}
  else if(act==='fill'){let n=0;commit(s=>{while(s.trips.length<s.perYear){build();const P=plan();const SG=suggest(P);const pick=SG.list.find(x=>x.fits)||SG.list[0];if(!pick)break;s.trips.push(tripFromCountries(pick.names));n++}});notify(n?`Added ${n} trip${n>1?'s':''}`:'No open windows left',!n)}
});
document.addEventListener('change',e=>{
  const el=e.target,act=el.dataset&&el.dataset.act;if(!act)return;
  if(el.id==='yearSel')return;
  const t=tripOf(el),i=t?tIdx(t):-1;
  if(t&&t.lock&&FROZEN.has(act)){render();return}
  if(act==='cont'&&t){const v=el.value;if(!v){commit(s=>{s.trips[i].cont=''});return}
    comboCache[t.id]={cont:v,list:combosFor(t.id,v),idx:0};
    if(!applyCombo(i,0)){commit(s=>{s.trips[i].cont=v});notify(`No unvisited, unplanned countries left in ${v}`,true)}}
  else if(act==='name'&&t)commit(s=>{const v=el.value.trim();const tt=s.trips[i];if(!v||v===tripName(tt)){tt.nameAuto=true;tt.name=tripName(tt)}else{tt.nameAuto=false;tt.name=v}});
  else if(act==='min'&&t)commit(s=>{const v=+el.value;s.trips[i].min=v;if(lens(s.trips[i])[1]<v)s.trips[i].max=v});
  else if(act==='max'&&t)commit(s=>{const v=+el.value;s.trips[i].max=v;if(lens(s.trips[i])[0]>v)s.trips[i].min=v});
  else if(act==='shade')commit(s=>{s.shade=el.value});
  else if(act==='spent')commit(s=>{s.spent=Math.max(0,Math.round((+el.value||0)*2)/2)});
  else if(act==='target')commit(s=>{s.target=Math.max(0,Math.round(+el.value||0))});
  else if(act==='perYear'){const n=+el.value;let gone=[],back=[],added=0;
    commit(s=>{s.perYear=n;s.parked=s.parked||[];
      /* fewer trips: the last-added ones are set aside; more trips: set-aside trips come back first, then the best suggestions */
      if(s.trips.length>n){for(let k=s.trips.length-1;k>=0&&s.trips.length>n;k--)if(!s.trips[k].lock)gone.unshift(...s.trips.splice(k,1));s.parked=[...gone,...s.parked].slice(0,10);if(gone.some(t=>s.shade==='t:'+t.id))s.shade=''}
      while(s.trips.length<n&&s.parked.length){const t=s.parked.shift();const busy=new Set(s.trips.flatMap(x=>countriesOf(x)));if(countriesOf(t).some(c=>busy.has(c)))continue;s.trips.push(t);back.push(t)}
      while(s.trips.length<n){build();const P=plan();const SG=suggest(P);const pick=SG.list.find(x=>x.fits)||SG.list[0];if(!pick)break;s.trips.push(tripFromCountries(pick.names));added++}});
    if(gone.length)notify(`Set aside ${gone.map(shownName).join('; ')}. Raising the number brings ${gone.length>1?'them':'it'} back.`);
    else if(back.length||added)notify(`${back.length?'Brought back '+back.map(shownName).join('; '):''}${back.length&&added?' and added ':added?'Added ':''}${added?added+' suggested trip'+(added>1?'s':''):''}`)}
  else if(act==='gap')commit(s=>{s.gap=+el.value});
  else if(act==='tripFTO')commit(s=>{s.tripFTO=+el.value});
  else if(act==='perTrip'){const n=+el.value;commit(s=>{s.perTrip=n;s.trips.forEach(tt=>fitTrip(tt,n,s));Object.keys(comboCache).forEach(k=>delete comboCache[k])})}
  else if(act==='hours')commit(s=>{s.hours[+el.dataset.k]=Math.max(0,Math.min(24,+el.value||0))});
  else if(act==='freeFri')commit(s=>{s.freeFri=el.checked});
  else if(act==='hol')commit(s=>{s.hol[el.dataset.k]=el.checked});
  else if(act==='shift')commit(s=>{s.shift=el.value});
  else if(act==='wWeather')commit(s=>{s.wWeather=+el.value});
  else if(act==='wRain')commit(s=>{s.wRain=+el.value});
  else if(act==='climYears'){commit(s=>{s.climYears=+el.value});setTimeout(()=>fetchClimate(),50)}
  else if(act==='tLo')commit(s=>{s.tLo=+el.value;if(s.tHi<s.tLo)s.tHi=s.tLo});
  else if(act==='tHi')commit(s=>{s.tHi=+el.value;if(s.tLo>s.tHi)s.tLo=s.tHi});
});
document.addEventListener('input',e=>{const a=e.target.dataset&&e.target.dataset.act;if(a==='wWeather')$('#wWv').textContent=e.target.value+'% weather';if(a==='wRain')$('#wRv').textContent=e.target.value+'% rain'});
document.addEventListener('keydown',e=>{if(e.target.classList&&e.target.classList.contains('ie')&&e.key==='Enter'){e.preventDefault();e.target.blur()}});
$('#yearSel').addEventListener('change',e=>commit(s=>{s.year=+e.target.value}));
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'&&popAnchor){e.preventDefault();closePop(true);return}
  const mod=mac?e.metaKey:e.ctrlKey;if(!mod)return;const k=e.key.toLowerCase();
  const inText=/INPUT|TEXTAREA/.test(document.activeElement.tagName)&&document.activeElement.type!=='checkbox'&&document.activeElement.type!=='range';
  if(k==='s'){e.preventDefault();if(e.shiftKey)save();else notify(user?'Your plan saves to your account as you go':'Your plan saves in this browser as you go')}
  else if(k==='o'){e.preventDefault();$('#fileIn').click()}
  else if(k==='z'&&!inText){e.preventDefault();e.shiftKey?redo():undo()}
  else if(k==='y'&&!inText){e.preventDefault();redo()}
});
addEventListener('beforeunload',persist);

const hot=window.claude&&window.claude.hot;
if(hot&&hot.snapshot)hot.snapshot(()=>({S,dirty}));
const start=d=>{if(d&&d.S){S=merge(d.S);dirty=!!d.dirty;hist=[JSON.stringify(S)];hpos=0}if(dedupe(S).length){hist=[JSON.stringify(S)];hpos=0;persist()}render();fetchClimate();fbInit()};
if(hot&&hot.ready)hot.ready(start);else start(null);
}
