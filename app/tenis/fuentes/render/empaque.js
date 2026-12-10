// Cómo va cada producto dentro del bolso. Cada pieza: [nombre, x, y, z, largo, ancho, alto] en mm,
// con el origen en una esquina del fondo del bolso. Lo leen scene.html (model=empaque), index.html
// y fisica/transporte_giro.py, que comprueba que nada choque ni se salga.
const EMPAQUE = {
  "bolso": [610, 305, 292],
  "util": [590, 285, 272],
  "lanzador": [
    ["Cabezal entero, de canto", 0, 0, 0, 334, 160, 240],
    ["Pata 1", 0, 160, 0, 455, 56, 56],
    ["Pata 2", 0, 216, 0, 455, 56, 56],
    ["Pata 3", 0, 160, 56, 455, 56, 56],
    ["Pata trasera, tramo de abajo", 0, 216, 56, 390, 62, 62],
    ["Riel en 2 mitades, una sobre otra", 0, 160, 118, 400, 84, 72],
    ["Pata trasera, tramo de arriba con la silla", 0, 190, 190, 430, 84, 62],
    ["Núcleo de la base", 340, 0, 0, 150, 150, 100],
    ["Batería en su cuna, de pie", 495, 0, 0, 71, 135, 157],
    ["Mástil con el bloque basculante y la caja de control", 435, 0, 157, 155, 280, 90],
    ["Compuerta del riel", 460, 160, 0, 100, 84, 60],
    ["Disco de la pata trasera", 0, 0, 240, 190, 190, 20]
  ],
  "aleatorio": [
    ["Cabezal entero, de canto", 0, 0, 0, 334, 160, 240],
    ["Pata 1", 0, 160, 0, 455, 56, 56],
    ["Pata 2", 0, 216, 0, 455, 56, 56],
    ["Pata 3", 0, 160, 56, 455, 56, 56],
    ["Pata trasera, tramo de abajo", 0, 216, 56, 390, 62, 62],
    ["Riel en 2 mitades, una sobre otra", 0, 160, 118, 400, 84, 72],
    ["Pata trasera, tramo de arriba con la silla", 0, 190, 190, 430, 84, 62],
    ["Núcleo de la base", 340, 0, 0, 150, 150, 100],
    ["Batería en su cuna, de pie", 495, 0, 0, 71, 135, 157],
    ["Mástil con el bloque basculante y la caja de control", 435, 0, 157, 155, 280, 90],
    ["Compuerta del riel", 460, 160, 0, 100, 84, 60],
    ["Tubo de caída con embudo", 460, 160, 60, 90, 90, 95],
    ["Anillo giratorio", 420, 0, 247, 170, 170, 25],
    ["Disco de la pata trasera", 0, 0, 240, 190, 190, 20],
    ["Soporte delantero del riel, acostado", 190, 0, 240, 175, 110, 30]
  ],
  "alimentador": [
    ["6 medias vueltas de la espiral, una dentro de otra", 0, 0, 0, 326, 275, 138],
    ["Par de tubos del mástil 1", 0, 0, 138, 400, 70, 70],
    ["Par de tubos del mástil 2", 0, 70, 138, 400, 70, 70],
    ["Par de tubos del mástil 3", 0, 140, 138, 400, 70, 70],
    ["Rampa de salida, de canto", 0, 210, 138, 300, 36, 84],
    ["Caja de control con las pilas", 300, 210, 138, 72, 64, 120],
    ["Pata 1, tramo largo", 0, 0, 208, 413, 44, 44],
    ["Pata 2, tramo largo", 0, 44, 208, 413, 44, 44],
    ["Pata 3, tramo largo", 0, 148, 208, 413, 44, 44],
    ["Pata 1, tramo del pie", 0, 88, 208, 215, 60, 60],
    ["Pata 2, tramo del pie, de pie", 476, 192, 0, 60, 60, 215],
    ["Pata 3, tramo del pie, de pie", 526, 0, 0, 60, 60, 215],
    ["Poste de la vuelta 1, con sus 4 brazos", 326, 0, 0, 100, 112, 112],
    ["Poste de la vuelta 2, con sus 4 brazos", 426, 0, 0, 100, 112, 112],
    ["Poste de la vuelta 3, con sus 4 brazos", 426, 0, 112, 100, 112, 112],
    ["Núcleo de la base", 326, 112, 0, 150, 150, 100],
    ["Tramo de salida con la compuerta, de pie", 476, 112, 0, 100, 80, 200],
    ["Bloque de salida con su brazo, de pie", 536, 192, 0, 45, 70, 140]
  ]
};
