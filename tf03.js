// Criando o objeto principal
const carro = {
  marca: 'Toyota',
  modelo: 'Corolla',
  ano: 2022,
  acessorios: ['ar condicionado', 'direção hidráulica', 'banco de couro']
};

console.log('Objeto carro:');
console.log(carro);

// Iteração nas propriedades do objeto com for...in
console.log('\nIteração nas propriedades do objeto:');
for (const prop in carro) {
  console.log(`${prop}: ${carro[prop]}`);
}

// Iteração nos itens do array com for...of
console.log('\nIteração nos itens do array acessorios:');
for (const acessorio of carro.acessorios) {
  console.log(acessorio);
}

// Comparação entre tipos de referência
console.log('\nComparação entre tipos de referência:');
const carro2 = carro;
console.log('carro === carro2:', carro === carro2); // true

// Exemplo de cópia por referência
console.log('\nExemplo de cópia por referência:');
carro2.modelo = 'Hilux';
console.log('carro:', carro);
console.log('carro2:', carro2);

// Exemplo de cópia com spread operator
console.log('\nExemplo de cópia com spread operator:');
const carro3 = { ...carro };
console.log('carro3:', carro3);
carro3.ano = 2024;
console.log('carro:', carro);
console.log('carro3:', carro3);

// Transformação do objeto em JSON com JSON.stringify()
console.log('\nTransformação do objeto em JSON:');
const carroJSON = JSON.stringify(carro);
console.log(carroJSON);