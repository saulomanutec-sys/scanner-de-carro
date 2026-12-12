// Perfis de veículo. O app começa pelo Gol G4 e cresce: cada modelo novo entra aqui com a ficha do manual.
// Quando o carro não está na lista, o dono preenche a ficha com os dados do manual dele.
window.MARCAS={
 oleo:'Volkswagen Maxi Performance (original), Shell Helix, Mobil, Castrol, Petronas Syntium. Sempre com "VW 502 00" escrito no rótulo.',
 cambio:'Volkswagen original, Petronas Tutela, TotalEnergies Traxium, Motul.',
 arref:'Volkswagen G12 original, Paraflu, Delphi. Use a mesma cor que já está no reservatório.',
 freio:'Bosch, Varga TRW, Volkswagen original.',
 filtros:'Tecfil, Mann, Mahle, Fram, Wega.',
 velas:'NGK, Bosch.',
 pastilhas:'Cobreq, Fras-le, Bosch, TRW.',
 bateria:'Moura, Heliar, Bosch.',
 pneus:'Pirelli, Michelin, Goodyear, Bridgestone.',
 correia:'Continental (Contitech), Gates, Dayco.'
};
window.VEIC={
 'gol-g4-10':{nome:'VW Gol G4 1.0 Flex',anos:'2008 a 2014',motor:'1.0 8V EA111 Total Flex',disp:0.999,tanque:55,comb:'Flex (gasolina e etanol)',
  ficha:[
   ['Óleo do motor','SAE 5W-40 sintético, norma VW 502 00. Compre 4 litros com o filtro (sobra um pouco para completar). Confira na vareta: entre o mínimo e o máximo.','oleo',
    'É normal o motor gastar um pouco de óleo: o manual da Volkswagen considera normal até meio litro a cada 1.000 km nesse motor. Por isso, confira a vareta a cada 1.000 km (ou uma vez por semana), com o carro no plano e o motor desligado há alguns minutos. Se estiver perto do mínimo, complete com o mesmo óleo 5W-40 VW 502 00, sem passar do máximo. Isso não é uma manutenção, é só completar. Se baixar mais que isso, ou se pingar no chão, procure um mecânico.\nNão use 15W-40 mineral nesse motor: ele forma borra. A borra que aparece na vareta e na tampa costuma vir de óleo fora da norma ou de troca atrasada.'],
   ['Filtro de óleo','Trocar junto com o óleo, toda vez.','filtros'],
   ['Óleo do câmbio','Câmbio manual MQ200: óleo SAE 75W ou 75W-80, API GL-4 (não use GL-5). Cerca de 2 litros. Confirme a quantidade na oficina ou no manual.','cambio',
    'Câmbio "ruim" às vezes melhora com óleo novo e certo, mas não resolve sincronizado gasto.'],
   ['Líquido de arrefecimento','Aditivo G12 (rosa) misturado com água, ou o pronto para uso. Complete só com o motor frio, até a marca do reservatório.','arref'],
   ['Fluido de freio','DOT 4. Trocar a cada 2 anos, porque ele absorve umidade.','freio'],
   ['Velas','Trocar a cada 20 mil km. Peça a vela certa para o motor 1.0 8V flex.','velas'],
   ['Correia dentada','Trocar a correia e o tensor juntos, no prazo. Se quebrar, o estrago no motor é grande.','correia'],
   ['Pastilhas de freio','Conferir a cada 10 mil km.','pastilhas'],
   ['Bateria','Testar uma vez por ano. Use o teste da bateria na partida, no app.','bateria'],
   ['Pneus','Medida original 175/70 R13. A calibragem certa está na etiqueta da coluna da porta ou na tampa do tanque. Calibre com os pneus frios, a cada 15 dias.','pneus'],
   ['Filtro de ar e de cabine','A cada 10 mil km, ou antes se rodar muito em estrada de terra.','filtros']
  ]}
};
// Identificação pelo chassi (VIN): fabricante pelas 3 primeiras letras e ano-modelo pela 10ª
window.WMI={'9BW':'Volkswagen (Brasil)','9BG':'Chevrolet (Brasil)','9BD':'Fiat (Brasil)','9BF':'Ford (Brasil)','93H':'Honda (Brasil)','9BR':'Toyota (Brasil)','93Y':'Renault (Brasil)','9BH':'Hyundai (Brasil)','935':'Citroën (Brasil)','936':'Peugeot (Brasil)','94D':'Nissan (Brasil)','8AP':'Fiat (Argentina)','8AF':'Ford (Argentina)','8AG':'Chevrolet (Argentina)','8AW':'Volkswagen (Argentina)','8AJ':'Toyota (Argentina)','WVW':'Volkswagen (Alemanha)','WAU':'Audi (Alemanha)','WBA':'BMW (Alemanha)','JTD':'Toyota (Japão)','KMH':'Hyundai (Coreia)'};
window.vinInfo=function(vin){
  if(!vin||vin.length<10)return null;const Y='ABCDEFGHJKLMNPRSTVWXY123456789';
  const c=vin[9];let ano=null;const i='ABCDEFGHJKLMNPRSTVWXY'.indexOf(c);if(i>=0)ano=2010+i;else if(/[1-9]/.test(c))ano=2000+ +c;
  return{fab:window.WMI[vin.slice(0,3)]||'fabricante não identificado ('+vin.slice(0,3)+')',ano,vw:vin.startsWith('9BW')||vin.startsWith('8AW')||vin.startsWith('WVW')};
};
