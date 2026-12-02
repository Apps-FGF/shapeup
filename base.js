/* ShapeUp — cadastros que já vêm prontos (cada pessoa recebe uma cópia na própria planilha e pode editar ou apagar).
 *
 * ALIMENTOS: valores por 100 g do alimento como está no nome (cozido, cru, grelhado…).
 *  - Calorias, proteína, carboidrato, gordura e fibra: TACO, Tabela Brasileira de Composição de Alimentos,
 *    4ª edição revisada e ampliada, NEPA/Unicamp, 2011 (https://nepa.unicamp.br/publicacoes/tabela-taco-pdf/).
 *  - Açúcar (a TACO não mede açúcares): USDA FoodData Central, SR Legacy (https://fdc.nal.usda.gov/), alimento equivalente,
 *    ajustado à quantidade de carboidrato da TACO (açúcar do USDA × carboidrato TACO ÷ carboidrato USDA).
 *  - Leite integral: a TACO não traz os valores, então tudo veio do USDA.
 *  O app mostra os valores por grama (= valor por 100 g ÷ 100).
 *
 * SUPLEMENTOS: mg por cápsula conforme as apresentações mais comuns à venda no Brasil (drogarias online, dez/2026).
 *  Confira sempre o rótulo da sua marca e ajuste.
 */
window.SHAPE_BASE = {
  versao: 1,
  // [nome, grupo, kcal, proteína g, carboidrato g, açúcar g, gordura g, fibra g, fonte]  (por 100 g)
  alimentos: [
    ["Arroz branco, cozido", "Cereais e pães", 128, 2.5, 28.1, 0.0, 0.2, 1.6, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Arroz integral, cozido", "Cereais e pães", 124, 2.6, 25.8, 0.2, 1.0, 2.7, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Aveia em flocos", "Cereais e pães", 394, 13.9, 66.6, 1.0, 8.5, 9.1, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Pão francês", "Cereais e pães", 300, 8.0, 58.6, 5.2, 3.1, 2.3, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Pão de forma integral", "Cereais e pães", 253, 9.4, 49.9, 5.1, 3.7, 6.9, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Macarrão (massa seca, crua)", "Cereais e pães", 371, 10.0, 77.9, 2.8, 1.3, 2.9, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Cuscuz de milho, cozido", "Cereais e pães", 113, 2.2, 25.3, 0.2, 0.7, 2.1, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Feijão carioca, cozido", "Feijões e leguminosas", 76, 4.8, 13.6, 0.2, 0.5, 8.5, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Feijão preto, cozido", "Feijões e leguminosas", 77, 4.5, 14.0, 0.2, 0.5, 8.4, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Lentilha, cozida", "Feijões e leguminosas", 93, 6.3, 16.3, 1.5, 0.5, 7.9, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Batata-doce, cozida", "Tubérculos", 77, 0.6, 18.4, 6.0, 0.1, 2.2, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Batata inglesa, cozida", "Tubérculos", 52, 1.2, 11.9, 0.5, 0.0, 1.3, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Mandioca (aipim), cozida", "Tubérculos", 125, 0.6, 30.1, 1.3, 0.3, 1.6, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Frango, peito sem pele, grelhado", "Carnes e ovos", 159, 32.0, 0.0, 0.0, 2.5, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Frango, peito sem pele, cru", "Carnes e ovos", 119, 21.5, 0.0, 0.0, 3.0, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Frango, coxa sem pele, cozida", "Carnes e ovos", 167, 26.9, 0.0, 0.0, 5.8, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Carne bovina, patinho, grelhado", "Carnes e ovos", 219, 35.9, 0.0, 0.0, 7.3, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Carne bovina, patinho, cru", "Carnes e ovos", 133, 21.7, 0.0, 0.0, 4.5, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Carne bovina, contrafilé sem gordura, grelhado", "Carnes e ovos", 194, 35.9, 0.0, 0.0, 4.5, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Carne bovina, acém moído, cozido", "Carnes e ovos", 212, 26.7, 0.0, 0.0, 10.9, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Carne bovina, alcatra (miolo), grelhada", "Carnes e ovos", 241, 31.9, 0.0, 0.0, 11.6, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Ovo de galinha, cozido", "Carnes e ovos", 146, 13.3, 0.6, 0.6, 9.5, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Ovo de galinha, cru", "Carnes e ovos", 143, 13.0, 1.6, 0.8, 8.9, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Salmão sem pele, grelhado", "Peixes", 243, 26.1, 0.0, 0.0, 14.5, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Atum em conserva (óleo)", "Peixes", 166, 26.2, 0.0, 0.0, 6.0, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Sardinha, assada", "Peixes", 164, 32.2, 0.0, 0.0, 3.0, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Leite de vaca integral", "Leite e derivados", 61, 3.2, 4.8, 4.8, 3.3, 0.0, "USDA FoodData Central (a TACO não traz o leite integral)"],
    ["Iogurte natural", "Leite e derivados", 51, 4.1, 1.9, 1.9, 3.0, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Queijo minas frescal", "Leite e derivados", 264, 17.4, 3.2, 1.5, 20.2, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Queijo muçarela", "Leite e derivados", 330, 22.6, 3.0, 1.4, 25.2, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Banana-prata", "Frutas", 98, 1.3, 26.0, 13.9, 0.1, 2.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Banana-nanica", "Frutas", 92, 1.4, 23.8, 12.8, 0.1, 1.9, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Maçã Fuji, com casca", "Frutas", 56, 0.3, 15.2, 11.4, 0.0, 1.3, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Laranja-pera", "Frutas", 37, 1.0, 8.9, 7.1, 0.1, 0.8, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Mamão formosa", "Frutas", 45, 0.8, 11.6, 8.4, 0.1, 1.8, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Mamão papaia", "Frutas", 40, 0.5, 10.4, 7.5, 0.1, 1.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Manga Tommy", "Frutas", 51, 0.9, 12.8, 11.6, 0.2, 2.1, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Morango", "Frutas", 30, 0.9, 6.8, 4.3, 0.3, 1.7, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Uva Itália", "Frutas", 53, 0.7, 13.6, 11.6, 0.2, 0.9, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Melancia", "Frutas", 33, 0.9, 8.1, 6.7, 0.0, 0.1, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Abacaxi", "Frutas", 48, 0.9, 12.3, 9.3, 0.1, 1.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Abacate", "Frutas", 96, 1.2, 6.0, 0.5, 8.4, 6.3, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Goiaba vermelha, com casca", "Frutas", 54, 1.1, 13.0, 8.1, 0.4, 6.2, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Kiwi", "Frutas", 51, 1.3, 11.5, 7.1, 0.6, 2.7, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Brócolis, cozido", "Verduras e legumes", 25, 2.1, 4.4, 0.8, 0.5, 3.4, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Tomate", "Verduras e legumes", 15, 1.1, 3.1, 2.1, 0.2, 1.2, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Cenoura, crua", "Verduras e legumes", 34, 1.3, 7.7, 3.8, 0.2, 3.2, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Alface crespa", "Verduras e legumes", 11, 1.3, 1.7, 0.5, 0.2, 1.8, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Azeite de oliva extravirgem", "Gorduras e oleaginosas", 884, 0.0, 0.0, 0.0, 100.0, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Amendoim, cru", "Gorduras e oleaginosas", 544, 27.2, 20.3, 5.9, 43.9, 8.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Castanha-do-pará", "Gorduras e oleaginosas", 643, 14.5, 15.1, 3.0, 63.5, 7.9, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
    ["Mel", "Outros", 309, 0.0, 84.0, 83.7, 0.0, 0.0, "TACO/Unicamp (4ª ed.) · açúcar: USDA"],
  ],
  // [nome, forma, mg por unidade, unidades por dose, observação]
  suplementos: [
    ["Maca peruana", "Cápsula", 500, 1, "Pó da raiz de maca. A cápsula mais vendida é a de 500 mg (também há de 550 mg e 1.000 mg)."],
    ["Ômega 3", "Cápsula gelatinosa", 1000, 1, "1.000 mg de óleo de peixe por cápsula. O mais comum traz 180 mg de EPA + 120 mg de DHA (os concentrados têm mais). Veja no rótulo."],
    ["Magnésio dimalato", "Cápsula", 500, 1, "500 mg de dimalato de magnésio por cápsula (também há 300 e 600 mg). O magnésio elementar é só uma parte disso e varia por marca: veja no rótulo."],
  ],
};
