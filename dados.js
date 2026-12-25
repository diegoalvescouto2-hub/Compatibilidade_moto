// Fontes: anúncios e lojas (não é o catálogo oficial). Confirme antes de comprar.
// Peças com o mesmo "codigo" aparecem como compatíveis.
const filtro = { parte: "Motor", nome: "Filtro de ar (original Honda)", codigo: "17211-KVS-F00" };
const pastilha = { parte: "Freio", nome: "Pastilha dianteira Cobreq (só versão com disco)", codigo: "N-949" };
const MOTOS = [
  { modelo: "Honda CG 150 Fan", ano: 2015, pecas: [
    filtro, pastilha,
    { parte: "Ignição", nome: "Vela NGK", codigo: "CPR8EA-9" },
    { parte: "Freio", nome: "Lona traseira Cobreq", codigo: "0302-CP" }
  ]},
  { modelo: "Honda CG 150 Titan", ano: 2015, pecas: [ filtro, pastilha ]},
  { modelo: "Honda CG 160 Fan", ano: 2016, pecas: [ filtro ]}
];
