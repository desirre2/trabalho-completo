import readline from 'readline'
const tela = readline.createInterface({
    input: process.stdin,
    output: process.stdout
})
console.log('===========================')
console.log('== BEM VINDO AO CHAT DO TENDOU ==')
console.log('===========================')
tela.question('Qual é o seu nome? ', (nome) => {
console.log(`Olá ${nome}! meu nome é Satori Tendou, sou um chefe de culinária chocolatiê`)

tela.question('Você esta conversando comigo para pegar dicas de receitas? (sim ou não) ', (resposta) => {
const respostaLimpa = resposta.toLowerCase().trim()
if (respostaLimpa === 'não') {
console.log('Me desculpe, então eu não poderei te ajudar, estou aqui apenas para compartilhar receitas ou orientar sobre elas.')
console.log('Fim.')
tela.close()
} else {
tela.question('Ok! Temos como opções comidas como: ciabatta e brownie qual dos dois você prefere aprender? ( ciabatta ou brownie) ', (respostaComida) => {
const receita = respostaComida.toLowerCase().trim()
if (receita === 'ciabatta') {
console.log('ingredientes:400 g de farinha de trigo, 300 ml de água morna, 1 e 1/2 colher (chá) de sal, 2 colheres (sopa) de azeite, 3 g de fermento biológico seco')
console.log('Em uma tigela grande, misture a água morna com o fermento biológico seco e o azeite. Peneire a farinha de trigo e o sal na mesma tigela e mexa novamente para incorporar todos os ingredientes até formar uma massa grudenta. Cubra a tigela com a massa com um pano limpo e deixe descansar por 15 minutos. Após o descanso, retire o pano e faça dobras na massa por toda a sua extensão, puxando da lateral para o centro. Repita esse movimento pelo menos 10 vezes. Dica: umedeça as mãos com água para a massa não grudar. Cubra novamente e deixe descansar por mais 30 minutos. Repita o processo das dobras. Em seguida, vire a massa de cabeça para baixo, cubra e deixe descansar por mais 30 minutos. Transfira a massa da ciabatta para uma bancada enfarinhada e ajuste com delicadeza para que fique em um formato retangular. Corte os pães em porções na quantidade e tamanho de sua preferência e mova-os para uma forma enfarinhada, deixando um espaço entre eles para crescer. Deixe a massa descansar por mais 30 minutos já cortada para o pão começar a ganhar forma. Leve a ciabatta para assar em um forno preaquecido a 250°C por 20 a 25 minutos ou até dourar levemente. Para criar a casquinha crocante, borrife um pouco de água na parte de baixo do forno ou adicione uma assadeira com água para fazer vapor na hora de assar a ciabatta. Espere esfriar e sirva em seguida.')
} else if (receita === 'brownie') {
console.log('ingredientes: 5 colheres de manteiga, 3 ovos,  3 xicara de achocolatado, 12 colheres de farinha de trigo, 6 colheres de açúcar')
console.log('Derreta a manteiga e reserve. Enquanto derrete a manteiga, misture os 3 ovos e a açúcar e misture bem. Acrescente a manteiga derretida no ovo e o açúcar. Agora é só misturar o achocolatado e o trigo. Unte uma forma com manteiga e achocolatado. Leve ao forno a 180° C por 30 minutos')
}

tela.question('Você quer aprender outra receita? (sim ou não) ', (questionamento) => {
const respostaQuestionamento = questionamento.toLowerCase().trim()
if (respostaQuestionamento === 'não') {
console.log('Ok, nosso atendimento ao cliente acabou aqui, esperamos que você tenha gostado!')
console.log('Fim.')
tela.close()
} else {
console.log('Ok! vamos continuar!') 
 }
tela.question('Você quer ver agora  ciabatta ou brownie? ( ciabatta ou brownie) ', (comida2) => {
const respostaComida2 = comida2.toLowerCase().trim()
if (respostaComida2 === 'ciabatta') {
console.log('ingredientes:400 g de farinha de trigo, 300 ml de água morna, 1 e 1/2 colher (chá) de sal, 2 colheres (sopa) de azeite, 3 g de fermento biológico seco')
console.log('Em uma tigela grande, misture a água morna com o fermento biológico seco e o azeite. Peneire a farinha de trigo e o sal na mesma tigela e mexa novamente para incorporar todos os ingredientes até formar uma massa grudenta. Cubra a tigela com a massa com um pano limpo e deixe descansar por 15 minutos. Após o descanso, retire o pano e faça dobras na massa por toda a sua extensão, puxando da lateral para o centro. Repita esse movimento pelo menos 10 vezes. Dica: umedeça as mãos com água para a massa não grudar. Cubra novamente e deixe descansar por mais 30 minutos. Repita o processo das dobras. Em seguida, vire a massa de cabeça para baixo, cubra e deixe descansar por mais 30 minutos. Transfira a massa da ciabatta para uma bancada enfarinhada e ajuste com delicadeza para que fique em um formato retangular. Corte os pães em porções na quantidade e tamanho de sua preferência e mova-os para uma forma enfarinhada, deixando um espaço entre eles para crescer. Deixe a massa descansar por mais 30 minutos já cortada para o pão começar a ganhar forma. Leve a ciabatta para assar em um forno preaquecido a 250°C por 20 a 25 minutos ou até dourar levemente. Para criar a casquinha crocante, borrife um pouco de água na parte de baixo do forno ou adicione uma assadeira com água para fazer vapor na hora de assar a ciabatta. Espere esfriar e sirva em seguida.')
} else if (respostaComida2 === 'brownie') {
console.log('ingredientes: 5 colheres de manteiga, 3 ovos,  3 xicara de achocolatado, 12 colheres de farinha de trigo, 6 colheres de açúcar')
console.log('Derreta a manteiga e reserve. Enquanto derrete a manteiga, misture os 3 ovos e a açúcar e misture bem. Acrescente a manteiga derretida no ovo e o açúcar. Agora é só misturar o achocolatado e o trigo. Unte uma forma com manteiga e achocolatado. Leve ao forno a 180° C por 30 minutos')

}

console.log('nosso atendimento ao cliente acabou aqui, esperamos que você tenha gostado!')
console.log('Fim.')
tela.close()
})
})
})
}
})
})
